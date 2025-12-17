import { eq } from "drizzle-orm";
import z from "zod";
import { db } from "@staycation/db";
import { users } from "@staycation/db/schema/users";
import { publicProcedure } from "../index";

export const userRouter = {
  getById: publicProcedure.input(z.object({ id: z.number() })).handler(async ({ input }) => {
    return await db.query.users.findFirst({
      where: eq(users.id, input.id),
    });
  }),
};
