import { Response } from "express";

/**
 * Sends a standardized success response.
 * 
 * @param res - Express response object
 * @param code - HTTP status code (default: 200)
 * @param title - Title or short description of the success
 * @param message - Detailed message (default: "Success")
 * @param data - Optional data payload to include
 */
export const sendSuccess = (
  res: Response,
  code = 200,
  title: string,
  message = "Success",
  data?: any
) => {
  return res.status(code).json({
    success: true,
    title,
    message,
   ...(data !== undefined && { data }),
  });
};

/**
 * Sends a standardized error response.
 * 
 * @param res - Express response object
 * @param code - HTTP status code (default: 500)
 * @param title - Title or short description of the error
 * @param message - Detailed error message (default: "Something went wrong")
 */
export const sendError = (
  res: Response,
  code = 500,
  title: string,
  message: string | string[] = "Something went wrong"  
) => {
  return res.status(code).json({
    success: false,
    title,
    message,
  });
};