import { pgTable, serial, integer, date, doublePrecision } from "drizzle-orm/pg-core";

export const openings = pgTable("openings", {
  id: serial("id").primaryKey(),
  saleId: integer("sale_id").notNull(),
  roomId: integer("room_id").notNull(),
  date: date("date").notNull(),
  stock: integer("stock").notNull(),
  price: doublePrecision("price").notNull(),
  discountPrice: doublePrecision("discount_price").notNull(),
});
