export interface User { id: number; first_name: string; last_name: string; email: string; }
export interface NewUser { first_name: string; last_name: string; email: string; }

import pool from '../config/db.js';

export async function findAll(): Promise<User[]> {
  const { rows } = await pool.query('SELECT id, first_name, last_name, email FROM users ORDER BY id');
  return rows;
}

export async function findById(id: number): Promise<User | null> {
  const { rows } = await pool.query('SELECT id, first_name, last_name, email FROM users WHERE id=$1', [id]);
  return rows[0] ?? null;
}

export async function insert(user: NewUser): Promise<User> {
  const { rows } = await pool.query(
    'INSERT INTO users (first_name, last_name, email) VALUES ($1,$2,$3) RETURNING id, first_name, last_name, email',
    [user.first_name, user.last_name, user.email]
  );
  return rows[0];
}

export async function update(id: number, user: NewUser): Promise<User | null> {
  const { rows } = await pool.query(
    'UPDATE users SET first_name=$1, last_name=$2, email=$3 WHERE id=$4 RETURNING id, first_name, last_name, email',
    [user.first_name, user.last_name, user.email, id]
  );
  return rows[0] ?? null;
}

export async function removeById(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM users WHERE id=$1', [id]);
  return (result.rowCount ?? 0) > 0;
}


