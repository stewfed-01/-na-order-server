import ThrowError from "../../../../middleware/errorHandler.js";
import { ContactTypes } from "../../types/contact.types.js";
import { BaseQuoteTypes } from "../../types/quote.types.js";
import ContactUserRepository from "../repository/contact.user.repository.js";

class ContactUserService {
  // ----------------------------
  // Helpers
  // ----------------------------
  private static validatePayload(data: any) {
    if (!data || typeof data !== "object") {
      throw new ThrowError(400, "VALIDATION_ERROR", "All fields are required");
    }
  }

  private static validateStringField(
    value: any,
    fieldName: string,
    message: string
  ) {
    if (!value || typeof value !== "string" || value.trim().length === 0) {
      throw new ThrowError(400, "VALIDATION_ERROR", message);
    }
  }

  // ----------------------------
  // Create Enquiry
  // ----------------------------
  static async createEnquiry(data: ContactTypes) {
    this.validatePayload(data);

    const { requiredService, phone, email, fname, lname, message } = data;

    this.validateStringField(fname, "fname", "First name is required");
    this.validateStringField(lname, "lname", "Last name is required");
    this.validateStringField(email, "email", "Email address is required");
    this.validateStringField(String(phone), "phone", "Phone number is required");
    this.validateStringField(message, "message", "Message is required");
    this.validateStringField(
      requiredService,
      "requiredService",
      "Please select a service type"
    );

    const result = await ContactUserRepository.createEnquiry(data);

    if (!result) {
      throw new ThrowError(
        500,
        "FAILURE",
        "Failed to send your response. Please try again later."
      );
    }

    return result;
  }

  // ----------------------------
  // Create Quote Request
  // ----------------------------
  static async createQuoteRequest(data: BaseQuoteTypes) {
    this.validatePayload(data);
    
    const { requiredService, location, phone, email, name, area, message } =
      data;

    this.validateStringField(name, "name", "Full name is required");
    this.validateStringField(email, "email", "Email address is required");
    this.validateStringField(String(phone), "phone", "Phone number is required");
    this.validateStringField(
      requiredService,
      "requiredService",
      "Please select a service type"
    );
    this.validateStringField(location, "location", "Location is required");
      this.validateStringField(area, "area", "Area is required");
      this.validateStringField(message, "message", "Message is required")

    // message is optional? If required, enable this:
    // this.validateStringField(message, "message", "Message is required");

    const result = await ContactUserRepository.createQuoteRequest(data);

    if (!result) {
      throw new ThrowError(
        500,
        "FAILURE",
        "Failed to send the request. Please try again later."
      );
    }

    return result;
  }
}

export default ContactUserService;
