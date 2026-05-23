import { pgTable, text, serial, integer, real, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bookingStatusEnum = pgEnum("booking_status", ["Confirmed", "Cancelled", "Pending"]);

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  bookingId: text("booking_id").notNull().unique(),
  busId: integer("bus_id").notNull(),
  userId: text("user_id"),
  passengerName: text("passenger_name").notNull(),
  passengerPhone: text("passenger_phone").notNull(),
  passengerEmail: text("passenger_email"),
  seats: integer("seats").array().notNull(),
  journeyDate: text("journey_date").notNull(),
  totalAmount: real("total_amount").notNull(),
  status: bookingStatusEnum("status").notNull().default("Confirmed"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, createdAt: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookingsTable.$inferSelect;
