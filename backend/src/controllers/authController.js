import { success } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validateLogin, validateRegister } from '../validators/authValidator.js';
import * as authService from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const payload = validateRegister(req.body);
  const result = await authService.register(payload);
  return success(res, 201, result, 'Registered successfully');
});

export const login = asyncHandler(async (req, res) => {
  const payload = validateLogin(req.body);
  const result = await authService.login(payload);
  return success(res, 200, result, 'Logged in successfully');
});

export const logout = asyncHandler(async (_req, res) => {
  return success(res, 200, null, 'Logged out successfully');
});

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);
  return success(res, 200, { user }, 'Current user fetched');
});
