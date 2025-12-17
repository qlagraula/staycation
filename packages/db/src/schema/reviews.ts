import { relations } from "drizzle-orm";
import { doublePrecision, integer, pgTable, serial } from "drizzle-orm/pg-core";
import { hotels } from "./hotels";
import { users } from "./users";

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  hotelId: integer("hotel_id")
    .notNull()
    .references(() => hotels.id),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  score: doublePrecision("score").notNull(),
});

export const reviewsRelations = relations(reviews, ({ one }) => ({
  hotel: one(hotels, {
    fields: [reviews.hotelId],
    references: [hotels.id],
  }),
}));
