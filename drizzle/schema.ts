import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  
  // User profile fields
  sex: varchar("sex", { length: 10 }),
  heightCm: int("heightCm"),
  weightKg: int("weightKg"),
  activityLevel: varchar("activityLevel", { length: 20 }),
  goal: varchar("goal", { length: 20 }),
  targetKcal: int("targetKcal"),
  pfcRatio: varchar("pfcRatio", { length: 50 }),
  sodiumTargetG: int("sodiumTargetG"),
  allergens: text("allergens"),
  isPremium: boolean("isPremium").default(false).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Subscriptions table for tracking user premium status
 */
export const subscriptions = mysqlTable("subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 255 }),
  stripePriceId: varchar("stripePriceId", { length: 255 }),
  status: varchar("status", { length: 50 }).notNull(), // active, canceled, past_due, etc.
  productId: varchar("productId", { length: 50 }).notNull(), // premium_monthly, premium_yearly
  currentPeriodStart: timestamp("currentPeriodStart"),
  currentPeriodEnd: timestamp("currentPeriodEnd"),
  cancelAtPeriodEnd: boolean("cancelAtPeriodEnd").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

/**
 * Payment history table
 */
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }),
  amount: int("amount").notNull(), // in cents/yen
  currency: varchar("currency", { length: 3 }).notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  productId: varchar("productId", { length: 50 }),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Food master table
 */
export const foods = mysqlTable("foods", {
  id: varchar("id", { length: 255 }).primaryKey(),
  nameJa: varchar("nameJa", { length: 255 }).notNull(),
  kana: varchar("kana", { length: 255 }),
  altNames: text("altNames"),
  category: varchar("category", { length: 100 }),
  servingSizeG: int("servingSizeG"),
  unit: varchar("unit", { length: 20 }),
  kcal: int("kcal"),
  proteinG: int("proteinG"),
  fatG: int("fatG"),
  carbG: int("carbG"),
  sugarG: int("sugarG"),
  sodiumEqG: int("sodiumEqG"), // stored as mg (multiply by 1000)
  source: varchar("source", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/**
 * Barcode table for JAN codes
 */
export const barcodes = mysqlTable("barcodes", {
  jan: varchar("jan", { length: 13 }).primaryKey(),
  productName: varchar("productName", { length: 255 }).notNull(),
  brand: varchar("brand", { length: 255 }),
  chain: varchar("chain", { length: 100 }),
  foodId: varchar("foodId", { length: 255 }),
  lastVerifiedAt: timestamp("lastVerifiedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

/**
 * Food logs table
 */
export const logs = mysqlTable("logs", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: int("userId").notNull(),
  loggedAt: timestamp("loggedAt").notNull(),
  mode: varchar("mode", { length: 20 }).notNull(), // single, set, course
  items: text("items").notNull(), // JSON array
  photoRefs: text("photoRefs"), // JSON array
  courseId: varchar("courseId", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

/**
 * Course information table
 */
export const courses = mysqlTable("courses", {
  id: varchar("id", { length: 255 }).primaryKey(),
  userId: int("userId").notNull(),
  restaurantName: varchar("restaurantName", { length: 255 }),
  courseTitle: varchar("courseTitle", { length: 255 }),
  participants: int("participants").notNull(),
  hasNomihodai: boolean("hasNomihodai").default(false).notNull(),
  startAt: timestamp("startAt").notNull(),
  endAt: timestamp("endAt"),
  beverages: text("beverages"), // JSON array
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Food = typeof foods.$inferSelect;
export type InsertFood = typeof foods.$inferInsert;
export type Barcode = typeof barcodes.$inferSelect;
export type InsertBarcode = typeof barcodes.$inferInsert;
export type Log = typeof logs.$inferSelect;
export type InsertLog = typeof logs.$inferInsert;
export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;