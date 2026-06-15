import { query } from '../config/db.js';

const mapUrl = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    userId: row.user_id,
    originalUrl: row.original_url,
    shortCode: row.short_code,
    clicksCount: row.clicks_count !== undefined ? parseInt(row.clicks_count, 10) : 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
};

export const createUrl = async ({ userId, originalUrl, shortCode }) => {
  const result = await query(
    `INSERT INTO urls (user_id, original_url, short_code)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, original_url, short_code, created_at, updated_at`,
    [userId, originalUrl, shortCode]
  );

  return mapUrl(result.rows[0]);
};

export const findUrlByShortCode = async (shortCode) => {
  const result = await query(
    `SELECT id, user_id, original_url, short_code, created_at, updated_at
     FROM urls
     WHERE short_code = $1`,
    [shortCode]
  );

  return mapUrl(result.rows[0]);
};

export const findUrlByIdForUser = async ({ id, userId }) => {
  const result = await query(
    `SELECT u.id, u.user_id, u.original_url, u.short_code, u.created_at, u.updated_at,
            COUNT(v.id)::int as clicks_count
     FROM urls u
     LEFT JOIN url_visits v ON u.id = v.url_id
     WHERE u.id = $1 AND u.user_id = $2
     GROUP BY u.id`,
    [id, userId]
  );

  return mapUrl(result.rows[0]);
};

export const listUrlsForUser = async (userId) => {
  const result = await query(
    `SELECT u.id, u.user_id, u.original_url, u.short_code, u.created_at, u.updated_at,
            COUNT(v.id)::int as clicks_count
     FROM urls u
     LEFT JOIN url_visits v ON u.id = v.url_id
     WHERE u.user_id = $1
     GROUP BY u.id
     ORDER BY u.created_at DESC`,
    [userId]
  );

  return result.rows.map(mapUrl);
};

export const updateUrlForUser = async ({ id, userId, originalUrl }) => {
  const result = await query(
    `UPDATE urls
     SET original_url = $3, updated_at = NOW()
     WHERE id = $1 AND user_id = $2
     RETURNING id, user_id, original_url, short_code, created_at, updated_at`,
    [id, userId, originalUrl]
  );

  return mapUrl(result.rows[0]);
};

export const deleteUrlForUser = async ({ id, userId }) => {
  const result = await query(
    `DELETE FROM urls
     WHERE id = $1 AND user_id = $2
     RETURNING id`,
    [id, userId]
  );

  return result.rowCount > 0;
};

export const createVisit = async ({ urlId, ipAddress, userAgent, referer }) => {
  const result = await query(
    `INSERT INTO url_visits (url_id, ip_address, user_agent, referer)
     VALUES ($1, $2, $3, $4)
     RETURNING id, url_id, ip_address, user_agent, referer, visited_at`,
    [urlId, ipAddress, userAgent, referer]
  );

  return result.rows[0];
};

export const getVisitsByUrlId = async (urlId) => {
  const result = await query(
    `SELECT id, url_id, ip_address, user_agent, referer, visited_at
     FROM url_visits
     WHERE url_id = $1
     ORDER BY visited_at DESC`,
    [urlId]
  );

  return result.rows.map((row) => ({
    id: row.id,
    urlId: row.url_id,
    ipAddress: row.ip_address,
    userAgent: row.user_agent,
    referer: row.referer,
    visitedAt: row.visited_at
  }));
};
