import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";

// User table
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  emailVerified: boolean("emailVerified").default(false),
  passwordHash: text("passwordHash"),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
});

// Account table (required by Better Auth)
export const account = pgTable("account", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  provider: text("provider").notNull(),
  providerAccountId: text("providerAccountId").notNull(),
  type: text("type").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
});

// Session table (for login sessions)
export const session = pgTable("session", {
  id: text("id").primaryKey(),
  userId: text("userId").notNull(),
  expires: timestamp("expires").notNull(),
  sessionToken: text("sessionToken").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
});

// Schema object to pass to Drizzle Adapter
export const schema = { user, account, session };
