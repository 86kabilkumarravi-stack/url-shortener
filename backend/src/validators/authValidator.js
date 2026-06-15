import validator from 'validator';
import { AppError } from '../utils/appError.js';

export const validateRegister = ({ email, password }) => {
  const errors = {};

  if (!email || !validator.isEmail(String(email))) {
    errors.email = 'A valid email is required';
  }

  if (!password || String(password).length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  if (Object.keys(errors).length) {
    throw new AppError('Validation failed', 400, errors);
  }

  return {
    email: String(email).trim().toLowerCase(),
    password: String(password)
  };
};

export const validateLogin = ({ email, password }) => {
  const errors = {};

  if (!email || !validator.isEmail(String(email))) {
    errors.email = 'A valid email is required';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  if (Object.keys(errors).length) {
    throw new AppError('Validation failed', 400, errors);
  }

  return {
    email: String(email).trim().toLowerCase(),
    password: String(password)
  };
};
