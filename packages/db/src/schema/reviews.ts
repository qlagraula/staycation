import { pgTable, serial, integer, doublePrecision } from "drizzle-orm/pg-core";

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  hotelId: integer("hotel_id").notNull(),
  userId: integer("user_id").notNull(),
  score: doublePrecision("score").notNull(),
});
