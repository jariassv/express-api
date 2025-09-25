import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  user: process.env.PGUSER || 'admin',
  password: process.env.PGPASSWORD || 'admin',
  database: process.env.PGDATABASE || 'northwind',
});

export default pool;


