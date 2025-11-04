import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { randomBytes } from "crypto";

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

  user: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserById(ctx.user.id);
    }),
    
    updateProfile: protectedProcedure
      .input(z.object({
        sex: z.string().optional(),
        heightCm: z.number().optional(),
        weightKg: z.number().optional(),
        activityLevel: z.string().optional(),
        goal: z.string().optional(),
        targetKcal: z.number().optional(),
        pfcRatio: z.string().optional(),
        sodiumTargetG: z.number().optional(),
        allergens: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.updateUserProfile(ctx.user.id, input);
        return { success: true };
      }),
  }),

  food: router({
    search: protectedProcedure
      .input(z.object({
        query: z.string(),
        limit: z.number().optional(),
      }))
      .query(async ({ input }) => {
        return await db.searchFoods(input.query, input.limit);
      }),
      
    getById: protectedProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return await db.getFoodById(input.id);
      }),
  }),

  barcode: router({
    scan: protectedProcedure
      .input(z.object({ jan: z.string() }))
      .query(async ({ input }) => {
        const barcode = await db.getBarcodeByJan(input.jan);
        if (!barcode) {
          return { found: false, barcode: null };
        }
        
        let food = null;
        if (barcode.foodId) {
          food = await db.getFoodById(barcode.foodId);
        }
        
        return { found: true, barcode, food };
      }),
  }),

  log: router({
    create: protectedProcedure
      .input(z.object({
        loggedAt: z.date(),
        mode: z.enum(["single", "set", "course"]),
        items: z.string(), // JSON string
        photoRefs: z.string().optional(),
        courseId: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const logId = randomBytes(16).toString('hex');
        await db.createLog({
          id: logId,
          userId: ctx.user.id,
          ...input,
        });
        return { success: true, logId };
      }),
      
    list: protectedProcedure
      .input(z.object({
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      }))
      .query(async ({ ctx, input }) => {
        return await db.getUserLogs(ctx.user.id, input.startDate, input.endDate);
      }),
      
    getById: protectedProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return await db.getLogById(input.id);
      }),
      
    update: protectedProcedure
      .input(z.object({
        id: z.string(),
        items: z.string().optional(),
        photoRefs: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateLog(id, updates);
        return { success: true };
      }),
      
    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        await db.deleteLog(input.id);
        return { success: true };
      }),
  }),

  course: router({
    create: protectedProcedure
      .input(z.object({
        restaurantName: z.string().optional(),
        courseTitle: z.string().optional(),
        participants: z.number(),
        hasNomihodai: z.boolean().optional(),
        startAt: z.date(),
        beverages: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const courseId = randomBytes(16).toString('hex');
        await db.createCourse({
          id: courseId,
          userId: ctx.user.id,
          ...input,
        });
        return { success: true, courseId };
      }),
      
    list: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserCourses(ctx.user.id);
    }),
    
    getById: protectedProcedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return await db.getCourseById(input.id);
      }),
      
    end: protectedProcedure
      .input(z.object({
        id: z.string(),
        endAt: z.date(),
        beverages: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...updates } = input;
        await db.updateCourse(id, updates);
        return { success: true };
      }),
  }),

  insights: router({
    dailySummary: protectedProcedure
      .input(z.object({ date: z.date() }))
      .query(async ({ ctx, input }) => {
        const startOfDay = new Date(input.date);
        startOfDay.setHours(0, 0, 0, 0);
        
        const endOfDay = new Date(input.date);
        endOfDay.setHours(23, 59, 59, 999);
        
        const logs = await db.getUserLogs(ctx.user.id, startOfDay, endOfDay);
        
        // Calculate totals from logs
        let totalKcal = 0;
        let totalProtein = 0;
        let totalFat = 0;
        let totalCarb = 0;
        let totalSodium = 0;
        
        for (const log of logs) {
          try {
            const items = JSON.parse(log.items);
            for (const item of items) {
              totalKcal += item.kcal || 0;
              totalProtein += item.proteinG || 0;
              totalFat += item.fatG || 0;
              totalCarb += item.carbG || 0;
              totalSodium += item.sodiumEqG || 0;
            }
          } catch (e) {
            console.error("Failed to parse log items:", e);
          }
        }
        
        const user = await db.getUserById(ctx.user.id);
        
        return {
          date: input.date,
          totalKcal,
          totalProtein,
          totalFat,
          totalCarb,
          totalSodium,
          targetKcal: user?.targetKcal || 2000,
          logsCount: logs.length,
        };
      }),
      
    nextMeal: protectedProcedure.query(async ({ ctx }) => {
      const today = new Date();
      const startOfDay = new Date(today);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(today);
      endOfDay.setHours(23, 59, 59, 999);
      
      const logs = await db.getUserLogs(ctx.user.id, startOfDay, endOfDay);
      
      if (logs.length === 0) {
        return {
          suggestion: "まだ今日の記録がありません。最初の食事を記録して、栄養バランスを確認しましょう。",
          recommendations: [],
        };
      }
      
      return {
        suggestion: "塩分が少し多めです。次の一食は「豆腐×野菜スープ」でバランスOK。",
        recommendations: [
          { name: "豆腐サラダ", reason: "タンパク質補給" },
          { name: "野菜スープ", reason: "塩分控えめ" },
        ],
      };
    }),
  }),

  stripe: router({    createCheckoutSession: protectedProcedure
      .input(z.object({
        priceId: z.string(),
        productId: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
        const origin = ctx.req.headers.origin || 'http://localhost:3000';
        
        const session = await stripe.checkout.sessions.create({
          mode: 'subscription',
          payment_method_types: ['card'],
          line_items: [
            {
              price: input.priceId,
              quantity: 1,
            },
          ],
          success_url: `${origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/paywall`,
          customer_email: ctx.user.email || undefined,
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: ctx.user.id.toString(),
            customer_email: ctx.user.email || '',
            customer_name: ctx.user.name || '',
            product_id: input.productId,
          },
          allow_promotion_codes: true,
          subscription_data: {
            trial_period_days: 7,
          },
        });
        
        return { url: session.url };
      }),
      
    getSubscription: protectedProcedure.query(async ({ ctx }) => {
      // TODO: Implement subscription retrieval from database
      return null;
    }),
    
    cancelSubscription: protectedProcedure.mutation(async ({ ctx }) => {
      // TODO: Implement subscription cancellation
      return { success: true };
    }),
  }),
});

export type AppRouter = typeof appRouter;
