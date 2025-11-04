import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, foods, barcodes, logs, courses, InsertLog, InsertCourse, InsertFood, InsertBarcode } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserProfile(userId: number, profile: Partial<InsertUser>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set(profile).where(eq(users.id, userId));
}

// Food operations
export async function searchFoods(query: string, limit: number = 20) {
  const db = await getDb();
  if (!db) return [];

  // Simple search by name (in production, use full-text search)
  const result = await db.select().from(foods)
    .where(eq(foods.nameJa, query))
    .limit(limit);

  return result;
}

export async function getFoodById(id: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(foods).where(eq(foods.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createFood(food: InsertFood) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(foods).values(food);
}

// Barcode operations
export async function getBarcodeByJan(jan: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(barcodes).where(eq(barcodes.jan, jan)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createBarcode(barcode: InsertBarcode) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(barcodes).values(barcode);
}

// Log operations
export async function createLog(log: InsertLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(logs).values(log);
}

export async function getUserLogs(userId: number, startDate?: Date, endDate?: Date) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(logs.userId, userId)];
  
  if (startDate && endDate) {
    conditions.push(gte(logs.loggedAt, startDate));
    conditions.push(lte(logs.loggedAt, endDate));
  }

  const result = await db.select().from(logs)
    .where(and(...conditions))
    .orderBy(desc(logs.loggedAt))
    .limit(100);
    
  return result;
}

export async function getLogById(id: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(logs).where(eq(logs.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateLog(id: string, updates: Partial<InsertLog>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(logs).set(updates).where(eq(logs.id, id));
}

export async function deleteLog(id: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(logs).where(eq(logs.id, id));
}

// Course operations
export async function createCourse(course: InsertCourse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(courses).values(course);
}

export async function getCourseById(id: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserCourses(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(courses)
    .where(eq(courses.userId, userId))
    .orderBy(desc(courses.startAt))
    .limit(50);

  return result;
}

export async function updateCourse(id: string, updates: Partial<InsertCourse>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(courses).set(updates).where(eq(courses.id, id));
}
