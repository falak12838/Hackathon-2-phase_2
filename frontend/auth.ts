import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { pool } from "./lib/db";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./auth-schema";

const db = drizzle(pool, { schema });

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET || 'your-super-secret-key-change-this',
  database: drizzleAdapter(db, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
});

export default auth;