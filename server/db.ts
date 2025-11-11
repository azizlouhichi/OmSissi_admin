import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, parents, InsertParent, children, InsertChild, subscriptionPlans, InsertSubscriptionPlan, payments, InsertPayment, stories, InsertStory, usageStats, InsertUsageStat } from "../drizzle/schema";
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

// Parent queries
export async function getAllParents() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(parents);
}

export async function getParentById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(parents).where(eq(parents.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createParent(data: InsertParent) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(parents).values(data);
}

export async function updateParent(id: number, data: Partial<InsertParent>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(parents).set(data).where(eq(parents.id, id));
}

export async function deleteParent(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(parents).where(eq(parents.id, id));
}

// Child queries
export async function getChildrenByParentId(parentId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(children).where(eq(children.parentId, parentId));
}

export async function getChildById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(children).where(eq(children.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createChild(data: InsertChild) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(children).values(data);
}

export async function updateChild(id: number, data: Partial<InsertChild>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(children).set(data).where(eq(children.id, id));
}

export async function deleteChild(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.delete(children).where(eq(children.id, id));
}

// Subscription Plan queries
export async function getAllSubscriptionPlans() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(subscriptionPlans);
}

export async function getSubscriptionPlanById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(subscriptionPlans).where(eq(subscriptionPlans.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createSubscriptionPlan(data: InsertSubscriptionPlan) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(subscriptionPlans).values(data);
}

export async function updateSubscriptionPlan(id: number, data: Partial<InsertSubscriptionPlan>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(subscriptionPlans).set(data).where(eq(subscriptionPlans.id, id));
}

// Payment queries
export async function getPaymentsByParentId(parentId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(payments).where(eq(payments.parentId, parentId));
}

export async function getAllPayments() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(payments);
}

export async function createPayment(data: InsertPayment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(payments).values(data);
}

export async function updatePayment(id: number, data: Partial<InsertPayment>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(payments).set(data).where(eq(payments.id, id));
}

// Story queries
export async function getStoriesByChildId(childId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(stories).where(eq(stories.childId, childId));
}

export async function getAllStories() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(stories);
}

export async function createStory(data: InsertStory) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.insert(stories).values(data);
}

// Usage stats queries
export async function getUsageStatsByParentId(parentId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(usageStats).where(eq(usageStats.parentId, parentId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUsageStats(id: number, data: Partial<InsertUsageStat>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.update(usageStats).set(data).where(eq(usageStats.id, id));
}
