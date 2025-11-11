import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";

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
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Parent accounts table
export const parents = mysqlTable("parents", {
  id: int("id").autoincrement().primaryKey(),
  firstName: varchar("firstName", { length: 100 }).notNull(),
  lastName: varchar("lastName", { length: 100 }).notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  subscriptionType: mysqlEnum("subscriptionType", ["free", "premium"]).default("free").notNull(),
  maxChildren: int("maxChildren").default(3).notNull(),
  maxStoriesPerDay: int("maxStoriesPerDay").default(5).notNull(),
  status: mysqlEnum("status", ["active", "suspended", "deleted"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Parent = typeof parents.$inferSelect;
export type InsertParent = typeof parents.$inferInsert;

// Children profiles table
export const children = mysqlTable("children", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId").notNull(),
  firstName: varchar("firstName", { length: 100 }).notNull(),
  avatar: varchar("avatar", { length: 50 }),
  age: int("age"),
  preferredLanguage: mysqlEnum("preferredLanguage", ["ar", "fr", "en"]).default("fr").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Child = typeof children.$inferSelect;
export type InsertChild = typeof children.$inferInsert;

// Subscription plans table
export const subscriptionPlans = mysqlTable("subscriptionPlans", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  type: mysqlEnum("type", ["free", "premium"]).notNull().unique(),
  maxChildren: int("maxChildren"),
  maxStoriesPerDay: int("maxStoriesPerDay"),
  audioEnabled: boolean("audioEnabled").default(true),
  illustrationsEnabled: boolean("illustrationsEnabled").default(true),
  price: decimal("price", { precision: 10, scale: 2 }).default("0"),
  durationDays: int("durationDays"),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;
export type InsertSubscriptionPlan = typeof subscriptionPlans.$inferInsert;

// Parent subscriptions table
export const parentSubscriptions = mysqlTable("parentSubscriptions", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId").notNull(),
  planId: int("planId").notNull(),
  startDate: timestamp("startDate").defaultNow().notNull(),
  endDate: timestamp("endDate"),
  status: mysqlEnum("status", ["active", "expired", "cancelled"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ParentSubscription = typeof parentSubscriptions.$inferSelect;
export type InsertParentSubscription = typeof parentSubscriptions.$inferInsert;

// Payments table
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("TND").notNull(),
  method: mysqlEnum("method", ["card", "paypal", "bank_transfer", "other"]).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
  transactionId: varchar("transactionId", { length: 255 }),
  paymentDate: timestamp("paymentDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

// Stories table
export const stories = mysqlTable("stories", {
  id: int("id").autoincrement().primaryKey(),
  childId: int("childId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  character: varchar("character", { length: 100 }),
  location: varchar("location", { length: 100 }),
  value: varchar("value", { length: 100 }),
  language: mysqlEnum("language", ["ar", "fr", "en"]).default("fr").notNull(),
  audioUrl: varchar("audioUrl", { length: 500 }),
  illustrationUrl: varchar("illustrationUrl", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Story = typeof stories.$inferSelect;
export type InsertStory = typeof stories.$inferInsert;

// Usage statistics table
export const usageStats = mysqlTable("usageStats", {
  id: int("id").autoincrement().primaryKey(),
  parentId: int("parentId"),
  childId: int("childId"),
  storiesGeneratedToday: int("storiesGeneratedToday").default(0),
  totalStoriesGenerated: int("totalStoriesGenerated").default(0),
  lastStoryDate: timestamp("lastStoryDate"),
  preferredLanguage: mysqlEnum("preferredLanguage", ["ar", "fr", "en"]).default("fr"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UsageStat = typeof usageStats.$inferSelect;
export type InsertUsageStat = typeof usageStats.$inferInsert;