import { failure } from '../utils/apiResponse.js';

export const notFoundHandler = (req, res) => {
  return failure(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
};

export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? 'Internal server error' : error.message;

  if (statusCode === 500) {
    console.error(error);
  }

  return failure(res, statusCode, message, error.details || null);
};
