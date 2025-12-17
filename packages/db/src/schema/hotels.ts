import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text } from "drizzle-orm/pg-core";
import { reviews } from "./reviews";

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  stars: integer("stars").notNull(),
  preview: text("preview").notNull(),
  pictureId: text("picture_id").notNull(),
});

export const hotelsRelations = relations(hotels, ({ many }) => ({
  reviews: many(reviews),
}));
