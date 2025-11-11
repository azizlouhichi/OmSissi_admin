import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  parents: router({
    list: protectedProcedure.query(async () => {
      const { getAllParents } = await import("./db");
      return getAllParents();
    }),
    getById: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getParentById } = await import("./db");
      return getParentById(input);
    }),
    create: protectedProcedure.input((val: any) => {
      if (!val.firstName || !val.lastName || !val.email || !val.passwordHash) {
        throw new Error("Missing required fields");
      }
      return val;
    }).mutation(async ({ input }) => {
      const { createParent } = await import("./db");
      return createParent(input);
    }),
    update: protectedProcedure.input((val: any) => {
      if (!val.id) throw new Error("ID is required");
      return val;
    }).mutation(async ({ input }) => {
      const { updateParent } = await import("./db");
      const { id, ...data } = input;
      return updateParent(id, data);
    }),
    delete: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("ID must be a number");
      return val;
    }).mutation(async ({ input }) => {
      const { deleteParent } = await import("./db");
      return deleteParent(input);
    }),
  }),

  children: router({
    listByParent: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Parent ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getChildrenByParentId } = await import("./db");
      return getChildrenByParentId(input);
    }),
    getById: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getChildById } = await import("./db");
      return getChildById(input);
    }),
    create: protectedProcedure.input((val: any) => {
      if (!val.parentId || !val.firstName) {
        throw new Error("Missing required fields");
      }
      return val;
    }).mutation(async ({ input }) => {
      const { createChild } = await import("./db");
      return createChild(input);
    }),
    update: protectedProcedure.input((val: any) => {
      if (!val.id) throw new Error("ID is required");
      return val;
    }).mutation(async ({ input }) => {
      const { updateChild } = await import("./db");
      const { id, ...data } = input;
      return updateChild(id, data);
    }),
    delete: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("ID must be a number");
      return val;
    }).mutation(async ({ input }) => {
      const { deleteChild } = await import("./db");
      return deleteChild(input);
    }),
  }),

  subscriptions: router({
    listPlans: protectedProcedure.query(async () => {
      const { getAllSubscriptionPlans } = await import("./db");
      return getAllSubscriptionPlans();
    }),
    getPlanById: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getSubscriptionPlanById } = await import("./db");
      return getSubscriptionPlanById(input);
    }),
    createPlan: protectedProcedure.input((val: any) => {
      if (!val.name || !val.type) {
        throw new Error("Missing required fields");
      }
      return val;
    }).mutation(async ({ input }) => {
      const { createSubscriptionPlan } = await import("./db");
      return createSubscriptionPlan(input);
    }),
    updatePlan: protectedProcedure.input((val: any) => {
      if (!val.id) throw new Error("ID is required");
      return val;
    }).mutation(async ({ input }) => {
      const { updateSubscriptionPlan } = await import("./db");
      const { id, ...data } = input;
      return updateSubscriptionPlan(id, data);
    }),
  }),

  payments: router({
    list: protectedProcedure.query(async () => {
      const { getAllPayments } = await import("./db");
      return getAllPayments();
    }),
    listByParent: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Parent ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getPaymentsByParentId } = await import("./db");
      return getPaymentsByParentId(input);
    }),
    create: protectedProcedure.input((val: any) => {
      if (!val.parentId || !val.amount || !val.method) {
        throw new Error("Missing required fields");
      }
      return val;
    }).mutation(async ({ input }) => {
      const { createPayment } = await import("./db");
      return createPayment(input);
    }),
    update: protectedProcedure.input((val: any) => {
      if (!val.id) throw new Error("ID is required");
      return val;
    }).mutation(async ({ input }) => {
      const { updatePayment } = await import("./db");
      const { id, ...data } = input;
      return updatePayment(id, data);
    }),
  }),

  stories: router({
    listByChild: protectedProcedure.input((val) => {
      if (typeof val !== "number") throw new Error("Child ID must be a number");
      return val;
    }).query(async ({ input }) => {
      const { getStoriesByChildId } = await import("./db");
      return getStoriesByChildId(input);
    }),
    listAll: protectedProcedure.query(async () => {
      const { getAllStories } = await import("./db");
      return getAllStories();
    }),
    create: protectedProcedure.input((val: any) => {
      if (!val.childId || !val.title || !val.content) {
        throw new Error("Missing required fields");
      }
      return val;
    }).mutation(async ({ input }) => {
      const { createStory } = await import("./db");
      return createStory(input);
    }),
  }),
});

export type AppRouter = typeof appRouter;
