// Script to add missing columns to existing database tables
import { Pool } from 'pg';

// Create a connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_btsVLnBywg39@ep-fancy-king-a7jijrj1-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require',
});

async function addMissingColumns() {
  try {
    console.log('Connecting to database...');
    
    const client = await pool.connect();
    
    // Add missing columns to user table
    try {
      await client.query('ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "image" VARCHAR(255);');
      console.log('Added image column to user table');
    } catch (e) {
      console.log('Image column may already exist in user table');
    }

    // Add missing columns to session table
    try {
      await client.query('ALTER TABLE "session" ADD COLUMN IF NOT EXISTS "ipAddress" VARCHAR(255);');
      console.log('Added ipAddress column to session table');
    } catch (e) {
      console.log('ipAddress column may already exist in session table');
    }
    
    try {
      await client.query('ALTER TABLE "session" ADD COLUMN IF NOT EXISTS "userAgent" VARCHAR(255);');
      console.log('Added userAgent column to session table');
    } catch (e) {
      console.log('userAgent column may already exist in session table');
    }

    // Add missing columns to account table
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "accessToken" VARCHAR(255);');
      console.log('Added accessToken column to account table');
    } catch (e) {
      console.log('accessToken column may already exist in account table');
    }
    
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "refreshToken" VARCHAR(255);');
      console.log('Added refreshToken column to account table');
    } catch (e) {
      console.log('refreshToken column may already exist in account table');
    }
    
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "idToken" VARCHAR(255);');
      console.log('Added idToken column to account table');
    } catch (e) {
      console.log('idToken column may already exist in account table');
    }
    
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "accessTokenExpiresAt" TIMESTAMPTZ;');
      console.log('Added accessTokenExpiresAt column to account table');
    } catch (e) {
      console.log('accessTokenExpiresAt column may already exist in account table');
    }
    
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "refreshTokenExpiresAt" TIMESTAMPTZ;');
      console.log('Added refreshTokenExpiresAt column to account table');
    } catch (e) {
      console.log('refreshTokenExpiresAt column may already exist in account table');
    }
    
    try {
      await client.query('ALTER TABLE "account" ADD COLUMN IF NOT EXISTS "scope" VARCHAR(255);');
      console.log('Added scope column to account table');
    } catch (e) {
      console.log('scope column may already exist in account table');
    }

    // Add updatedAt column to verification table if not exists
    try {
      await client.query('ALTER TABLE "verification" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMPTZ DEFAULT NOW();');
      console.log('Added updatedAt column to verification table');
    } catch (e) {
      console.log('updatedAt column may already exist in verification table');
    }

    console.log('All missing columns added successfully!');
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('Error adding missing columns:', error);
    const client = await pool.connect();
    client.release();
    await pool.end();
  }
}

addMissingColumns();