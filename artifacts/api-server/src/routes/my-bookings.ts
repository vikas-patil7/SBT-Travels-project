import { Router } from "express";
import { db, bookingsTable, busesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/bookings/my", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const bookings = await db
      .select({
        id: bookingsTable.id,
        bookingId: bookingsTable.bookingId,
        busId: bookingsTable.busId,
        passengerName: bookingsTable.passengerName,
        passengerPhone: bookingsTable.passengerPhone,
        passengerEmail: bookingsTable.passengerEmail,
        seats: bookingsTable.seats,
        journeyDate: bookingsTable.journeyDate,
        totalAmount: bookingsTable.totalAmount,
        status: bookingsTable.status,
        createdAt: bookingsTable.createdAt,
        busName: busesTable.name,
        busFrom: busesTable.from,
        busTo: busesTable.to,
        departureTime: busesTable.departureTime,
        arrivalTime: busesTable.arrivalTime,
        busType: busesTable.busType,
      })
      .from(bookingsTable)
      .leftJoin(busesTable, eq(bookingsTable.busId, busesTable.id))
      .where(eq(bookingsTable.userId, req.user.id))
      .orderBy(bookingsTable.createdAt);

    res.json(
      bookings.map((b) => ({
        ...b,
        createdAt: b.createdAt?.toISOString() ?? new Date().toISOString(),
        busName: b.busName ?? "Unknown Bus",
        busFrom: b.busFrom ?? "",
        busTo: b.busTo ?? "",
        departureTime: b.departureTime ?? "",
        arrivalTime: b.arrivalTime ?? "",
        busType: b.busType ?? "AC",
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch user bookings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
