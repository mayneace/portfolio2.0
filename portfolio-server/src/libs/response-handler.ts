import type { Response } from "express";

export const sendSuccessResponse = <T>(
  res: Response,
  status: number,
  message: string,
  body?: T,
): void => {
  res.status(status).json({
    success: true,
    message,
    ...(body !== undefined && { body }),
  });
};

export const sendErrorResponse = <T>(
  res: Response,
  status: number,
  message: string,
  details?: T,
): void => {
  res.status(status).json({
    success: false,
    message,
    ...(details !== undefined && { details }),
  });
};