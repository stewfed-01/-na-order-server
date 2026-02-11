import { Request, Response } from "express";
import { sendError, sendSuccess } from "../../../../common/helper/responseHandler.js";
import ThrowError from "../../../../middleware/errorHandler.js";
import ContactAdminService from "../service/contact.admin.service.js";

class ContactAdminController {
    static async listContact(req: Request, res: Response): Promise<any> {
        try {
            const data = await ContactAdminService.listContact(req.query);

            return sendSuccess(res, 200, "Contact List Retrieved", "Data retrieved successfully", data)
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
    
    static async listQuote(req: Request, res: Response): Promise<any> {
        try {
            const data = await ContactAdminService.listQuote(req.query);

            return sendSuccess(res, 200, "Contact List Retrieved", "Data retrieved successfully", data)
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
    static async viewQuote(req: Request, res: Response): Promise<any> {
        try {
            const id = req.params.id
            const data = await ContactAdminService.viewQuote(id as string);

            return sendSuccess(res, 200, "Quote Retrieved", "Data retrieved successfully", data)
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
    static async removeRequest(req: Request, res: Response): Promise<any> {
        try {
            await ContactAdminService.removeRequest(req.query, req.params.id as string)

            return sendSuccess(res, 200, "Removed Request Success", "Request removed successfully!")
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

export default ContactAdminController;