const { execSync } = require('child_process');
const fs = require('fs');
const { Client } = require('pg');
require('dotenv').config();

async function run() {
  const sql = fs.readFileSync('migrations/schema.sql', 'utf8');
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    await client.query(sql);
    console.log('Migrations ran successfully.');
  } catch (e) {
    console.error('Migration error:', e);
    process.exit(1);
  } finally {
    await client.end();
  }
}
run();
