import 'dotenv/config';
import express from 'express';
import usersRouter from './routes/users.routes.js';
import { errorHandler } from './middlewares/error.js';
import pool from './config/db.js';

const app = express();
app.use(express.json());

app.use('/users', usersRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Crear tabla automáticamente al iniciar
async function initDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE
      )
    `);
    console.log(' Tabla users verificada/creada');
  } catch (error) {
    console.error(' Error creando tabla:', error instanceof Error ? error.message : String(error));
  }
}

const port = Number(process.env.PORT || 3000);
app.listen(port, async () => {
  await initDatabase();
  console.log(`API listening on port ${port}`);
});

app.use(errorHandler);

export default app;


