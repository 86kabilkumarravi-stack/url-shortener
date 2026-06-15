import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { AppError } from '../utils/appError.js';
import { signAccessToken } from '../utils/token.js';
import { createUser, findUserByEmail, findUserById } from '../repositories/userRepository.js';

const hashPassword = (password, rounds) => new Promise((resolve, reject) => {
  bcrypt.hash(password, rounds, (err, hash) => {
    if (err) return reject(err);
    resolve(hash);
  });
});

const comparePassword = (password, hash) => new Promise((resolve, reject) => {
  bcrypt.compare(password, hash, (err, same) => {
    if (err) return reject(err);
    resolve(same);
  });
});

const publicUser = (user) => ({
  id: user.id,
  email: user.email,
  createdAt: user.createdAt
});

export const register = async ({ email, password }) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError('Email is already registered', 409);
  }

  const passwordHash = await hashPassword(password, env.bcryptSaltRounds);
  const user = await createUser({ email, passwordHash });
  const token = signAccessToken(user);

  return {
    user: publicUser(user),
    token
  };
};

export const login = async ({ email, password }) => {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await comparePassword(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  return {
    user: publicUser(user),
    token: signAccessToken(user)
  };
};

export const getCurrentUser = async (userId) => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return publicUser(user);
};
