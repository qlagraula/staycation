import { publicProcedure } from "../index";
import type { RouterClient } from "@orpc/server";
import { userRouter } from "./user";
import { hotelRouter } from "./hotel";

export const appRouter = {
  healthCheck: publicProcedure.handler(() => {
    return "OK";
  }),
  user: userRouter,
  hotel: hotelRouter,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
