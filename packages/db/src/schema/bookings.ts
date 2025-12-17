import { pgTable, serial, integer, date } from "drizzle-orm/pg-core";

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  date: date("date").notNull(),
  userId: integer("user_id").notNull(),
  roomId: integer("room_id").notNull(),
});
