import type { unstable_MiddlewareFunction } from "react-router";

export const securityMiddleware: unstable_MiddlewareFunction = async (
  _context,
  next,
) => {
  return next();
};
