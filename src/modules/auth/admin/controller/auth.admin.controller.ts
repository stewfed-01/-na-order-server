import { Request, Response } from "express";
import ThrowError from "../../../../middleware/errorHandler.js";
import {
  sendError,
  sendSuccess,
} from "../../../../common/helper/responseHandler.js";
import AuthAdminService from "../services/auth.admin.service.js";

class AuthAdminController {
  static async adminLogin(req: Request, res: Response): Promise<any> {
    try {

      const token = await AuthAdminService.adminLogin(req.body);
      return sendSuccess(res, 200, "Login Success", "Login Successfull", token);
    } catch (error) {
      if (error instanceof ThrowError) {
        return sendError(res, error.code, error.title, error.message);
      } else if (error instanceof Error) {
        return sendError(res, 500, "Internal Server Error", error.message);
      } else {
        return sendError(
          res,
          500,
          "Internal Server Error",
          "Unknown Error Occurred"
        );
      }
    }
  }
}

export default AuthAdminController;
