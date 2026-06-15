import { AppError } from '../utils/appError.js';
import { verifyAccessToken } from '../utils/token.js';

export const requireAuth = (req, _res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError('Authentication token is required', 401));
  }

  try {
    const token = header.slice('Bearer '.length);
    const payload = verifyAccessToken(token);
    req.user = {
      id: payload.sub,
      email: payload.email
    };
    return next();
  } catch (_error) {
    return next(new AppError('Invalid or expired authentication token', 401));
  }
};
