import { pgTable, serial, integer, text } from "drizzle-orm/pg-core";

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  stars: integer("stars").notNull(),
  preview: text("preview").notNull(),
  pictureId: text("picture_id").notNull(),
});
