import { env } from '../config/env.js';
import { AppError } from '../utils/appError.js';
import { generateShortCode } from '../utils/shortCode.js';
import {
  createUrl,
  deleteUrlForUser,
  findUrlByIdForUser,
  findUrlByShortCode,
  listUrlsForUser,
  updateUrlForUser,
  createVisit,
  getVisitsByUrlId
} from '../repositories/urlRepository.js';

const withShortUrl = (url) => ({
  ...url,
  shortUrl: `${env.appBaseUrl}/${url.shortCode}`
});

const createUniqueCode = async () => {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const shortCode = generateShortCode(8);
    const existing = await findUrlByShortCode(shortCode);

    if (!existing) {
      return shortCode;
    }
  }

  throw new AppError('Could not generate a unique short code', 500);
};

export const createShortUrl = async ({ userId, originalUrl }) => {
  const shortCode = await createUniqueCode();
  const url = await createUrl({ userId, originalUrl, shortCode });
  return withShortUrl(url);
};

export const listUserUrls = async (userId) => {
  const urls = await listUrlsForUser(userId);
  return urls.map(withShortUrl);
};

export const getUserUrl = async ({ id, userId }) => {
  const url = await findUrlByIdForUser({ id, userId });
  if (!url) {
    throw new AppError('URL not found', 404);
  }

  return withShortUrl(url);
};

export const updateUserUrl = async ({ id, userId, originalUrl }) => {
  const url = await updateUrlForUser({ id, userId, originalUrl });
  if (!url) {
    throw new AppError('URL not found', 404);
  }

  return withShortUrl(url);
};

export const deleteUserUrl = async ({ id, userId }) => {
  const deleted = await deleteUrlForUser({ id, userId });
  if (!deleted) {
    throw new AppError('URL not found', 404);
  }
};

export const resolveShortCode = async (shortCode, clientInfo = {}) => {
  const url = await findUrlByShortCode(shortCode);
  if (!url) {
    throw new AppError('Short URL not found', 404);
  }

  try {
    await createVisit({
      urlId: url.id,
      ipAddress: clientInfo.ipAddress,
      userAgent: clientInfo.userAgent,
      referer: clientInfo.referer
    });
  } catch (error) {
    console.error('Error logging visit:', error);
  }

  return url.originalUrl;
};

export const getUrlAnalytics = async ({ id, userId }) => {
  const url = await findUrlByIdForUser({ id, userId });
  if (!url) {
    throw new AppError('URL not found', 404);
  }

  const visits = await getVisitsByUrlId(id);
  const lastVisitedAt = visits.length > 0 ? visits[0].visitedAt : null;

  return {
    clicksCount: url.clicksCount,
    lastVisitedAt,
    recentVisits: visits
  };
};
