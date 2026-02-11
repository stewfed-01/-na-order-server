import { Request, Response } from "express";
import ThrowError from "../../../../middleware/errorHandler.js";
import {
  sendError,
  sendSuccess,
} from "../../../../common/helper/responseHandler.js";
import ContactUserService from "../service/contact.user.service.js";

class ContactUserController {
  static async createEnquiry(req: Request, res: Response): Promise<any> {
    try {
      console.log("Enquiry hits now...", req.body);
      await ContactUserService.createEnquiry(req.body);

      return sendSuccess(
        res,
        201,
        "Enquiry Created",
        "Your response was sended"
      );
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

  static async createQuoteRequest(req: Request, res: Response): Promise<any> {
    try {
      // console.log("Quote request hitting...", req.body);
      await ContactUserService.createQuoteRequest(req.body);

      return sendSuccess(
        res,
        201,
        "Quote Data Saved Succesfully",
        "Thank you! Your request has been submitted. We will contact you soon."
      );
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

export default ContactUserController;
