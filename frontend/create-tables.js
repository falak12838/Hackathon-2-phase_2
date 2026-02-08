// Simple script to create database tables directly with SQL
import { Pool } from 'pg';

// Create a connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_btsVLnBywg39@ep-fancy-king-a7jijrj1-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require',
});

async function createTables() {
  try {
    console.log('Connecting to database...');
    
    const client = await pool.connect();
    
    // Create user table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "user" (
        "id" VARCHAR(255) PRIMARY KEY,
        "name" VARCHAR(255) NOT NULL,
        "email" VARCHAR(255) UNIQUE NOT NULL,
        "emailVerified" BOOLEAN DEFAULT FALSE NOT NULL,
        "createdAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
        "updatedAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL
      );
    `);
    console.log('User table created');

    // Create session table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "session" (
        "id" VARCHAR(255) PRIMARY KEY,
        "expiresAt" TIMESTAMPTZ NOT NULL,
        "token" VARCHAR(255) UNIQUE NOT NULL,
        "userId" VARCHAR(255) NOT NULL,
        "createdAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
        "updatedAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
        FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE
      );
    `);
    console.log('Session table created');

    // Create account table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "account" (
        "id" VARCHAR(255) PRIMARY KEY,
        "accountId" VARCHAR(255) NOT NULL,
        "providerId" VARCHAR(255) NOT NULL,
        "userId" VARCHAR(255) NOT NULL,
        "password" VARCHAR(255),
        "createdAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
        "updatedAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL,
        FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE
      );
    `);
    console.log('Account table created');

    // Create verification table
    await client.query(`
      CREATE TABLE IF NOT EXISTS "verification" (
        "id" VARCHAR(255) PRIMARY KEY,
        "identifier" VARCHAR(255) NOT NULL,
        "value" VARCHAR(255) NOT NULL,
        "expiresAt" TIMESTAMPTZ NOT NULL,
        "createdAt" TIMESTAMPTZ DEFAULT NOW() NOT NULL
      );
    `);
    console.log('Verification table created');

    console.log('All tables created successfully!');
    
    // Create indexes
    await client.query('CREATE INDEX IF NOT EXISTS "session_userId_idx" ON "session" ("userId");');
    await client.query('CREATE INDEX IF NOT EXISTS "account_userId_idx" ON "account" ("userId");');
    await client.query('CREATE INDEX IF NOT EXISTS "verification_identifier_idx" ON "verification" ("identifier");');
    
    console.log('Indexes created successfully!');
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('Error creating tables:', error);
    const client = await pool.connect();
    client.release();
    await pool.end();
  }
}

createTables();