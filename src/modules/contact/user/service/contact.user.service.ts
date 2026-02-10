import ThrowError from "../../../../middleware/errorHandler.js";
import { ContactTypes } from "../../types/contact.types.js";
import { BaseQuoteTypes } from "../../types/quote.types.js";
import ContactUserRepository from "../repository/contact.user.repository.js";

class ContactUserService {

    static async createEnquiry(data: ContactTypes) {

        if (!data) {
            throw new ThrowError(400, "Validation Error", "All fields are required")
        }
        const { contact, email, fname, lname, message } = data

        if (!contact || !email || !fname || !lname || !message) {
            throw new ThrowError(400, "Validation Error", "All fields are required")
        }

        const result = await ContactUserRepository.createEnquiry(data);

        if (!result) {
            throw new ThrowError(500, "Failed to save contact", "Failed to send your response")
        }

    }

    static async createQuoteRequest(data: BaseQuoteTypes) {


        if (!data) {
            throw new ThrowError(400, "VALIDATION_ERROR", "All fields are required")
        }
        const { contact, departureCity, destinationCity, email, items, name, serviceType } = data
        if (!name || name.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Full name is requiredF"
            );
        }

        if (!email || email.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Email address is required"
            );
        }

        if (!contact || contact.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Contact number is required"
            );
        }

        if (!serviceType || serviceType.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Please select a service type"
            );
        }

        if (!departureCity || departureCity.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Departure city is required"
            );
        }

        if (!destinationCity || destinationCity.trim().length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Destination city is required"
            );
        }

        // if (!serviceMetrics || serviceMetrics.trim().length === 0) {
        //     throw new ThrowError(
        //         400,
        //         "VALIDATION_ERROR",
        //         "Service metrics are required (e.g. house size, distance, weight)"
        //     );
        // }

        if (!items || !Array.isArray(items) || items.length === 0) {
            throw new ThrowError(
                400,
                "VALIDATION_ERROR",
                "Please add at least one item for relocation"
            );
        }

        const result = await ContactUserRepository.createQuoteRequest(data);
        if (!result) {
            throw new ThrowError(500, "FAILURE", "Failed to send the request.Please try again later")
        }
        return;
    }


}


export default ContactUserService;