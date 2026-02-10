// ─────────────────────────────────────────────────────────────
// Imports
// ─────────────────────────────────────────────────────────────
import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
// ─────────────────────────────────────────────────────────────
// Type Declarations & Extensions
// ─────────────────────────────────────────────────────────────

// Extend Express's Request object to include custom user fields
declare global {
  namespace Express {
    interface Request {
      token: string;
      role: "ADMIN";
      isAdmin: boolean;
    }
  }
}

// Define the expected structure of our decoded JWT payload
interface JWTPayload extends JwtPayload {
  token: string;
  isAdmin: boolean;
  role: string;
}

// ─────────────────────────────────────────────────────────────
// Middleware Class
// ─────────────────────────────────────────────────────────────

class AuthMiddleware {
  // Use environment variable or fallback for JWT secret key
  private static readonly SECRET_KEY = process.env.JWT_SECRET || "";

  /**
   * Middleware to authenticate incoming requests using JWT
   * - Extracts token from Authorization header
   * - Validates token using secret key
   * - Attaches decoded user data to request object if valid
   */
  static authenticationToken(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    // Retrieve the 'Authorization' header (e.g., "Bearer <token>")
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Extract token

    // If no token is provided, deny access
    if (!token) {
      res.status(401).json({
        title: "Unauthorized",
        message: "Access denied. Unauthorized Access.",
      });
      return;
    }

    // Verify the token
    jwt.verify(token, AuthMiddleware.SECRET_KEY, (err, decoded) => {
      // Handle token verification errors
      if (err) {
        if (err.name === "TokenExpiredError") {
          res.status(401).json({
            title: "Token Expired",
            message: "Your session has expired. Please log in again.",
          });
        } else {
          res.status(401).json({
            title: "Token Invalid",
            message: err,
          });
        }
        return;
      }

      // Token is valid, cast payload and assign user data to request object
      const payload = decoded as JWTPayload;
      console.log("Payload data is",payload)
      req.token = payload.token;
      req.role = payload.role as any;
      req.isAdmin = payload.isAdmin;
      // Proceed to the next middleware
      next();
    });
  }

  /**
   * Middleware to enforce admin-only access
   * - Requires the user to have `isAdmin` flag set to true
   */
  static isAdmin(req: Request, res: Response, next: NextFunction): void {
    // Check if the authenticated user has admin privileges
    const adminUserId = process.env.CUSTOM_TOKEN!;
    if (!req.isAdmin && req.role !== "ADMIN" && req.token !== adminUserId) {
      res.status(403).json({
        title: "Forbidden",
        message: "Access denied. Admin rights required.",
      });
      return;
    }

    // User is authorized as admin, proceed
    next();
  }
}

export default AuthMiddleware;
