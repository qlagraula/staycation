import { db } from "@staycation/db";
import { hotels } from "@staycation/db/schema/hotels";
import { publicProcedure } from "../index";

export const hotelRouter = {
  getAll: publicProcedure.handler(async () => {
    return await db.select().from(hotels);
  }),
};
