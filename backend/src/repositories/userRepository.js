import { query } from '../config/db.js';

const mapUser = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    createdAt: row.created_at
  };
};

export const createUser = async ({ email, passwordHash }) => {
  const result = await query(
    `INSERT INTO users (email, password_hash)
     VALUES ($1, $2)
     RETURNING id, email, password_hash, created_at`,
    [email, passwordHash]
  );

  return mapUser(result.rows[0]);
};

export const findUserByEmail = async (email) => {
  const result = await query(
    `SELECT id, email, password_hash, created_at
     FROM users
     WHERE email = $1`,
    [email]
  );

  return mapUser(result.rows[0]);
};

export const findUserById = async (id) => {
  const result = await query(
    `SELECT id, email, password_hash, created_at
     FROM users
     WHERE id = $1`,
    [id]
  );

  return mapUser(result.rows[0]);
};
