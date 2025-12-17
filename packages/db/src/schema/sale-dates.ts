import { pgTable, serial, timestamp, date } from "drizzle-orm/pg-core";

export const saleDates = pgTable("sale_dates", {
  id: serial("id").primaryKey(),
  startDate: timestamp("start_date", { withTimezone: false }).notNull(),
  endDate: timestamp("end_date", { withTimezone: false }).notNull(),
  bookableDays: date("bookable_days").array(),
});
