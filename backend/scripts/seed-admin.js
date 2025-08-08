const bcrypt = require('bcrypt');
const { Client } = require('pg');
require('dotenv').config();

async function seed() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  try {
    const password = process.env.ADMIN_PASSWORD || 'Admin123!';
    const hash = await bcrypt.hash(password, 12);
    const res = await client.query(
      `INSERT INTO users (name,email,password_hash,role) VALUES ($1,$2,$3,$4)
       ON CONFLICT (email) DO UPDATE SET name=EXCLUDED.name RETURNING id`,
      ['Admin', process.env.ADMIN_EMAIL || 'admin@example.com', hash, 'admin']
    );
    console.log('Admin seeded, id:', res.rows[0].id, 'email:', process.env.ADMIN_EMAIL || 'admin@example.com');
  } catch(e){
    console.error('Seed error', e);
  } finally {
    await client.end();
  }
}
seed();
