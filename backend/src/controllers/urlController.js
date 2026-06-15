import { success } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validateUrlPayload } from '../validators/urlValidator.js';
import * as urlService from '../services/urlService.js';

export const create = asyncHandler(async (req, res) => {
  const { originalUrl } = validateUrlPayload(req.body);
  const url = await urlService.createShortUrl({ userId: req.user.id, originalUrl });
  return success(res, 201, { url }, 'Short URL created');
});

export const list = asyncHandler(async (req, res) => {
  const urls = await urlService.listUserUrls(req.user.id);
  return success(res, 200, { urls }, 'URLs fetched');
});

export const getOne = asyncHandler(async (req, res) => {
  const url = await urlService.getUserUrl({ id: req.params.id, userId: req.user.id });
  return success(res, 200, { url }, 'URL fetched');
});

export const update = asyncHandler(async (req, res) => {
  const { originalUrl } = validateUrlPayload(req.body);
  const url = await urlService.updateUserUrl({
    id: req.params.id,
    userId: req.user.id,
    originalUrl
  });
  return success(res, 200, { url }, 'URL updated');
});

export const remove = asyncHandler(async (req, res) => {
  await urlService.deleteUserUrl({ id: req.params.id, userId: req.user.id });
  return success(res, 200, null, 'URL deleted');
});

export const redirect = asyncHandler(async (req, res) => {
  const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];
  const referer = req.headers['referer'] || req.headers['referrer'];

  const originalUrl = await urlService.resolveShortCode(req.params.shortCode, {
    ipAddress,
    userAgent,
    referer
  });
  return res.redirect(302, originalUrl);
});

export const getAnalytics = asyncHandler(async (req, res) => {
  const analytics = await urlService.getUrlAnalytics({
    id: req.params.id,
    userId: req.user.id
  });
  return success(res, 200, { analytics }, 'Analytics fetched');
});
