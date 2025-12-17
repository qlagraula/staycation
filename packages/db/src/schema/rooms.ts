import { pgTable, serial, integer, text } from "drizzle-orm/pg-core";

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  hotelId: integer("hotel_id").notNull(),
});
