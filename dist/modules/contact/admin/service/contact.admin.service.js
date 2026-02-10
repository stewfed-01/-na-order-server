import { ObjectId } from "mongodb";
import ThrowError from "../../../../middleware/errorHandler.js";
import ContactAdminRepository from "../repository/contact.admin.repository.js";
class ContactAdminService {
    static async listContact(queryParams) {
        const { search = "", startDate, endDate, page = 1, limit = 10, } = queryParams;
        const skip = (Number(page) - 1) * Number(limit);
        const query = {};
        const trimmedSearch = typeof search === "string" ? search.trim() : "";
        if (trimmedSearch) {
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedSearch)) {
                query.email = { $regex: trimmedSearch, $options: "i" };
            }
            else if (/^[0-9]{7,15}$/.test(trimmedSearch)) {
                query.contact = { $regex: trimmedSearch };
            }
            else {
                query.fname = { $regex: trimmedSearch, $options: "i" };
            }
        }
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate)
                query.createdAt.$gte = new Date(startDate);
            if (endDate) {
                const end = new Date(endDate);
                end.setHours(23, 59, 59, 999); // end of the day
                query.createdAt.$lte = end;
            }
        }
        const res = await ContactAdminRepository.listContact(query, skip, Number(limit));
        return {
            meta: {
                page,
                limit,
                totalItems: res.totalEnquiries,
                totalPages: res.totalPages,
                totalEnquiriesThisWeek: res.totalEnquiriesThisWeek,
                todaysEnquiriesCount: res.todaysEnquiriesCount
            },
            data: res.enquiries
        };
    }
    static async listQuote(queryParams) {
        const { search = "", startDate, endDate, page = 1, limit = 10, } = queryParams;
        const skip = (Number(page) - 1) * Number(limit);
        const query = {};
        const trimmedSearch = typeof search === "string" ? search.trim() : "";
        if (trimmedSearch) {
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedSearch)) {
                query.email = { $regex: trimmedSearch, $options: "i" };
            }
            else if (/^[0-9]{7,15}$/.test(trimmedSearch)) {
                query.contact = { $regex: trimmedSearch };
            }
            else {
                query.name = { $regex: trimmedSearch, $options: "i" };
            }
        }
        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate)
                query.createdAt.$gte = new Date(startDate);
            if (endDate) {
                const end = new Date(endDate);
                end.setHours(23, 59, 59, 999); // end of the day
                query.createdAt.$lte = end;
            }
        }
        return await ContactAdminRepository.listQuote(query, skip, Number(limit));
    }
    static async viewQuote(id) {
        if (!id || !ObjectId.isValid(id)) {
            throw new ThrowError(400, "VALIDATION_ERROR", "id not valid");
        }
        const data = await ContactAdminRepository.viewQuote(id);
        if (!data || data === null) {
            throw new ThrowError(404, "not found", "quote not found!");
        }
        return data;
    }
    static async removeRequest(queryParams, id) {
        const { source } = queryParams;
        if (!id) {
            throw new ThrowError(400, "VALIDATION_ERROR", "Id is required");
        }
        if (!source || !["contact", "quote"].includes(source)) {
            throw new ThrowError(400, "VALIDATION_ERROR", "Invalid source");
        }
        const isExists = source === "contact"
            ? await ContactAdminRepository.findContactRequestById(id)
            : await ContactAdminRepository.findQuoteRequestById(id);
        if (!isExists) {
            throw new ThrowError(404, "NOT_FOUND", "Request not found");
        }
        const result = source === "contact"
            ? await ContactAdminRepository.deleteContactById(id)
            : await ContactAdminRepository.deleteQuoteById(id);
        if (!result) {
            throw new ThrowError(500, "REQUEST_DELETION_FAILED", "Failed to delete request");
        }
        return {
            success: true,
            message: "Request deleted successfully",
        };
    }
}
export default ContactAdminService;
