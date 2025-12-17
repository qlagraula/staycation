import { db } from "@staycation/db";
import { hotels } from "@staycation/db/schema/hotels";
import { reviews } from "@staycation/db/schema/reviews";
import { average, count } from "@staycation/db/utils";

import { eq } from "drizzle-orm";
import { publicProcedure } from "../index";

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
      })
      .from(hotels)
      .leftJoin(reviews, eq(reviews.hotelId, hotels.id))
      .groupBy(hotels.id);
  }),
};
