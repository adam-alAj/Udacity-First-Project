import { Request, Response, NextFunction } from 'express';

export function errorHandeler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  let status = 500;
  if (err.message.includes('required')) status = 400;
  if (err.message.includes('not found')) status = 404;
  res.status(status).json({
    error: err.message,
  });
}
