import { getDB } from "../../../../config/dbConnection.js";
class ContactUserRepository {
    static contactCollectionName = "contact_enquiries";
    static quoteCollectionName = "quote_enquiries";
    static async createEnquiry(data) {
        const { acknowledged } = await getDB().
            collection(this.contactCollectionName).
            insertOne({ ...data, createdAt: new Date() });
        return acknowledged;
    }
    static async createQuoteRequest(data) {
        const { acknowledged } = await getDB().collection(this.quoteCollectionName).insertOne({ ...data, createdAt: new Date() });
        return acknowledged;
    }
}
export default ContactUserRepository;
