// databasepg.js
import { Client } from 'pg'; // using require for simplicity

async function test() {
  const client = new Client({
    host: 'localhost',
    port: 5432,                    // ← fixed
    user: 'postgres',
    password: 'Solomon',           // change if different
    database: 'Nairobi Apparel'    // ← change to your real DB name (check DBeaver)
  });

  try {
    await client.connect();
    console.log('Connected to database! ✅');

    const result = await client.query('SELECT * FROM users');
    console.log('Users in database:');
    console.log(result.rows); // should show array of objects

  } catch (error) {
    console.error('Error:');
    console.error(error.message);
  } finally {
    await client.end();
    console.log('Connection closed.');
  }
}

test();