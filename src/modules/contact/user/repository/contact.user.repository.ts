import { getDB } from "../../../../config/dbConnection.js";
import { ContactTypes } from "../../types/contact.types.js";
import { BaseQuoteTypes } from "../../types/quote.types.js";

class ContactUserRepository {


    private static contactCollectionName = "contact_enquiries"
    private static quoteCollectionName = "quote_enquiries"
    static async createEnquiry(data: ContactTypes) {
        const { acknowledged } = await getDB().
            collection(this.contactCollectionName).
            insertOne({ ...data, createdAt: new Date() });
        return acknowledged
    }

    static async createQuoteRequest(data: BaseQuoteTypes) {
        const { acknowledged } = await getDB().collection(this.quoteCollectionName).insertOne({ ...data, createdAt: new Date() })
        return acknowledged;
    }
}


export default ContactUserRepository;