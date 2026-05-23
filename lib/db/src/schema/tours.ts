import { pgTable, text, serial, real, integer, boolean, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tourCategoryEnum = pgEnum("tour_category", ["Karnataka", "Goa", "Temple", "HillStation", "Beach"]);

export const toursTable = pgTable("tours", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  destination: text("destination").notNull(),
  duration: text("duration").notNull(),
  price: real("price").notNull(),
  originalPrice: real("original_price"),
  rating: real("rating").notNull(),
  reviewCount: integer("review_count").notNull().default(0),
  category: tourCategoryEnum("category").notNull(),
  highlights: text("highlights").array().notNull().default([]),
  imageUrl: text("image_url").notNull(),
  available: boolean("available").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTourSchema = createInsertSchema(toursTable).omit({ id: true, createdAt: true });
export type InsertTour = z.infer<typeof insertTourSchema>;
export type Tour = typeof toursTable.$inferSelect;
