import validator from 'validator';
import { AppError } from '../utils/appError.js';

export const validateUrlPayload = ({ originalUrl }) => {
  if (!originalUrl || !validator.isURL(String(originalUrl), {
    protocols: ['http', 'https'],
    require_protocol: true
  })) {
    throw new AppError('Validation failed', 400, {
      originalUrl: 'A valid http or https URL is required'
    });
  }

  return {
    originalUrl: String(originalUrl).trim()
  };
};
