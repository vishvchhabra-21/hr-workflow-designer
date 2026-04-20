import { PAGINATION } from "../config/constants.js";

export const toPagination = (page?: number, limit?: number): { page: number; limit: number; skip: number } => {
  const safePage = page && page > 0 ? page : PAGINATION.DEFAULT_PAGE;
  const safeLimit = Math.min(limit && limit > 0 ? limit : PAGINATION.DEFAULT_LIMIT, PAGINATION.MAX_LIMIT);
  const skip = (safePage - 1) * safeLimit;

  return { page: safePage, limit: safeLimit, skip };
};