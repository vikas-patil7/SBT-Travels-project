import { pgTable, text, serial, real, pgEnum, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const parcelStatusEnum = pgEnum("parcel_status", ["Picked", "InTransit", "OutForDelivery", "Delivered"]);

export const parcelsTable = pgTable("parcels", {
  id: serial("id").primaryKey(),
  trackingId: text("tracking_id").notNull().unique(),
  senderName: text("sender_name").notNull(),
  receiverName: text("receiver_name").notNull(),
  from: text("from").notNull(),
  to: text("to").notNull(),
  weight: real("weight"),
  status: parcelStatusEnum("status").notNull().default("Picked"),
  timeline: jsonb("timeline").notNull().default([]),
  estimatedDelivery: text("estimated_delivery").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertParcelSchema = createInsertSchema(parcelsTable).omit({ id: true, createdAt: true });
export type InsertParcel = z.infer<typeof insertParcelSchema>;
export type Parcel = typeof parcelsTable.$inferSelect;
