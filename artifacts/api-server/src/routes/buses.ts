import { Router } from "express";
import { db } from "@workspace/db";
import { busesTable, bookingsTable } from "@workspace/db";
import { SearchBusesQueryParams, CreateBookingBody } from "@workspace/api-zod";
import { eq, and, ilike, or } from "drizzle-orm";
import { randomUUID } from "crypto";

const router = Router();

router.get("/buses/search", async (req, res) => {
  const parse = SearchBusesQueryParams.safeParse(req.query);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid query params" });
    return;
  }
  const { from, to } = parse.data;
  try {
    const buses = await db
      .select()
      .from(busesTable)
      .where(
        and(
          ilike(busesTable.from, `%${from}%`),
          ilike(busesTable.to, `%${to}%`)
        )
      );
    res.json(buses.map(b => ({
      ...b,
      amenities: b.amenities ?? [],
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to search buses");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/buses/:busNumber/tracking", async (req, res) => {
  const { busNumber } = req.params;
  const TRACKING_DATA: Record<string, object> = {
    "KA01AB1234": {
      busNumber: "KA01AB1234",
      busName: "Shri Basaveshwara Express",
      currentLocation: "Mandya",
      eta: "2:30 PM",
      driverName: "Rajesh Kumar",
      driverContact: "+91 98765 43210",
      speed: 62,
      status: "OnTime",
      lastUpdated: new Date().toISOString(),
    },
    "KA-456": {
      busNumber: "KA-456",
      busName: "SBT Luxury Sleeper",
      currentLocation: "Tumkur",
      eta: "5:45 PM",
      driverName: "Suresh Nayak",
      driverContact: "+91 87654 32109",
      speed: 55,
      status: "Delayed",
      lastUpdated: new Date().toISOString(),
    },
    "KA19F2345": {
      busNumber: "KA19F2345",
      busName: "SBT Volvo AC",
      currentLocation: "Hassan",
      eta: "7:00 PM",
      driverName: "Mohan Gowda",
      driverContact: "+91 76543 21098",
      speed: 70,
      status: "OnTime",
      lastUpdated: new Date().toISOString(),
    },
  };

  const data = TRACKING_DATA[busNumber.toUpperCase()] || TRACKING_DATA[busNumber];
  if (!data) {
    res.status(404).json({ error: "Bus not found" });
    return;
  }
  res.json(data);
});

router.post("/bookings", async (req, res) => {
  const parse = CreateBookingBody.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid booking data" });
    return;
  }
  const { busId, passengerName, passengerPhone, passengerEmail, seats, journeyDate } = parse.data;
  try {
    const [bus] = await db.select().from(busesTable).where(eq(busesTable.id, busId));
    if (!bus) {
      res.status(404).json({ error: "Bus not found" });
      return;
    }
    const totalAmount = seats.length * bus.price;
    const bookingId = `SBT${Date.now().toString().slice(-8)}`;
    const userId = req.isAuthenticated() ? req.user.id : null;
    const [booking] = await db.insert(bookingsTable).values({
      bookingId,
      busId,
      userId,
      passengerName,
      passengerPhone,
      passengerEmail: passengerEmail ?? null,
      seats,
      journeyDate,
      totalAmount,
      status: "Confirmed",
    }).returning();
    // Update available seats
    await db.update(busesTable)
      .set({ availableSeats: Math.max(0, bus.availableSeats - seats.length) })
      .where(eq(busesTable.id, busId));
    res.status(201).json({
      ...booking,
      createdAt: booking.createdAt?.toISOString() ?? new Date().toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create booking");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
