import { pgTable, text, serial, integer, real, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const busTypeEnum = pgEnum("bus_type", ["AC", "NonAC"]);
export const seatTypeEnum = pgEnum("seat_type", ["Sleeper", "Seater", "SemiSleeper"]);

export const busesTable = pgTable("buses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  from: text("from").notNull(),
  to: text("to").notNull(),
  departureTime: text("departure_time").notNull(),
  arrivalTime: text("arrival_time").notNull(),
  busType: busTypeEnum("bus_type").notNull(),
  seatType: seatTypeEnum("seat_type").notNull(),
  price: real("price").notNull(),
  availableSeats: integer("available_seats").notNull(),
  totalSeats: integer("total_seats").notNull(),
  rating: real("rating").notNull(),
  amenities: text("amenities").array().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertBusSchema = createInsertSchema(busesTable).omit({ id: true, createdAt: true });
export type InsertBus = z.infer<typeof insertBusSchema>;
export type Bus = typeof busesTable.$inferSelect;
