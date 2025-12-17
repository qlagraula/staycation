import { db } from "@staycation/db";
import { hotels } from "@staycation/db/schema/hotels";
import { reviews } from "@staycation/db/schema/reviews";
import { average, count, min, percentage } from "@staycation/db/utils";

import { openings } from "@staycation/db/schema/openings";
import { rooms } from "@staycation/db/schema/rooms";
import { eq, sql } from "drizzle-orm";
import { publicProcedure } from "../index";

const CURRENT_SALE_ID = 90;

export const hotelRouter = {
  getAll: publicProcedure.handler(async () => {
    return await db
      .select({
        id: hotels.id,
        name: hotels.name,
        stars: hotels.stars,
        preview: hotels.preview,
        pictureId: hotels.pictureId,
        reviewCount: count(reviews.id),
        rating: average(reviews.score),
        discountPrice: min(openings.discountPrice),
        price: min(openings.price),
        discountPercentage: percentage(min(openings.discountPrice), min(openings.price)),
      })
      .from(hotels)
      .leftJoin(reviews, eq(reviews.hotelId, hotels.id))
      .innerJoin(rooms, eq(rooms.hotelId, hotels.id))
      .innerJoin(openings, eq(openings.roomId, rooms.id))
      .where(
        sql`
        ${openings.saleId} = ${CURRENT_SALE_ID}
        and ${openings.stock} > 0
      `,
      )
      .groupBy(hotels.id);
  }),
};
