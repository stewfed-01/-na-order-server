import { ObjectId } from "mongodb";
import { getDB } from "../../../../config/dbConnection.js";
class ContactAdminRepository {
    static contactEnquiryCollectionName = "contact_enquiries";
    static quoteEnquiryCollectionName = "quote_enquiries";
    static async findContactRequestById(id) {
        const data = await getDB()
            .collection(this.contactEnquiryCollectionName)
            .findOne({ _id: new ObjectId(id) });
        return !!data;
    }
    static async findQuoteRequestById(id) {
        // console.log("Quote found hit");
        const data = await getDB()
            .collection(this.quoteEnquiryCollectionName)
            .findOne({ _id: new ObjectId(id) });
        // console.log("Data found", data);
        return !!data;
    }
    static async listContact(query, skip, limit) {
        const collection = getDB().collection(this.contactEnquiryCollectionName);
        const currentDate = new Date();
        // Determine sort order
        let sortOrder = { createdAt: -1 }; // default descending
        if (query.createdAt) {
            sortOrder = { createdAt: 1 }; // ascending if date range applied
        }
        // Fetch paginated data
        const data = await collection
            .find(query)
            .sort(sortOrder)
            .skip(skip)
            .limit(limit)
            .toArray();
        // Total enquiries overall
        const totalEnquiries = await collection.countDocuments(query);
        // Today's enquiries
        const startOfDay = new Date(currentDate);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(currentDate);
        endOfDay.setHours(23, 59, 59, 999);
        // console.log("Start of day", startOfDay)
        // console.log("End of day", endOfDay)
        const todaysEnquiriesCount = await collection.countDocuments({
            createdAt: { $gte: startOfDay, $lte: endOfDay },
        });
        // This week's enquiries (Monday to Sunday)
        const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 1 = Monday, ...
        const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() + diffToMonday);
        startOfWeek.setHours(0, 0, 0, 0);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);
        const totalEnquiriesThisWeek = await collection.countDocuments({
            createdAt: { $gte: startOfWeek, $lte: endOfWeek },
        });
        // console.log("logging response", {
        //   enquiries: data,
        //   totalEnquiriesThisWeek,
        //   todaysEnquiriesCount,
        //   totalEnquiries,
        //   totalPages: Math.ceil(totalEnquiries / limit),
        // });
        return {
            enquiries: data,
            totalEnquiriesThisWeek,
            todaysEnquiriesCount,
            totalEnquiries,
            totalPages: Math.ceil(totalEnquiries / limit),
        };
    }
    static async listQuote(query, skip, limit) {
        const collection = getDB().collection(this.quoteEnquiryCollectionName);
        const currentDate = new Date();
        // Determine sort order
        let sortOrder = { createdAt: -1 }; // default descending
        if (query.createdAt) {
            sortOrder = { createdAt: 1 }; // ascending if date range applied
        }
        // Fetch paginated data
        const data = await collection
            .find(query)
            .sort(sortOrder)
            .skip(skip)
            .limit(limit)
            .toArray();
        // Total enquiries overall
        const totalEnquiries = await collection.countDocuments(query);
        // Today's enquiries
        const startOfDay = new Date(currentDate);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(currentDate);
        endOfDay.setHours(23, 59, 59, 999);
        console.log("Start of day", startOfDay);
        console.log("End of day", endOfDay);
        const todaysEnquiriesCount = await collection.countDocuments({
            createdAt: { $gte: startOfDay, $lte: endOfDay },
        });
        // This week's enquiries (Monday to Sunday)
        const dayOfWeek = currentDate.getDay(); // 0 = Sunday, 1 = Monday, ...
        const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() + diffToMonday);
        startOfWeek.setHours(0, 0, 0, 0);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);
        endOfWeek.setHours(23, 59, 59, 999);
        const totalEnquiriesThisWeek = await collection.countDocuments({
            createdAt: { $gte: startOfWeek, $lte: endOfWeek },
        });
        // console.log("logging response", {
        //   enquiries: data,
        //   totalEnquiriesThisWeek,
        //   todaysEnquiriesCount,
        //   totalEnquiries,
        //   totalPages: Math.ceil(totalEnquiries / limit),
        // });
        return {
            enquiries: data,
            totalEnquiriesThisWeek,
            todaysEnquiriesCount,
            totalEnquiries,
            totalPages: Math.ceil(totalEnquiries / limit),
        };
    }
    static async viewQuote(id) {
        const collection = getDB().collection(this.quoteEnquiryCollectionName);
        // Fetch paginated data
        const data = await collection.findOne({ _id: new ObjectId(id) });
        return data;
    }
    static async deleteContactById(id) {
        const { deletedCount } = await getDB()
            .collection(this.contactEnquiryCollectionName)
            .deleteOne({ _id: new ObjectId(id) });
        return deletedCount > 0;
    }
    static async deleteQuoteById(id) {
        const { deletedCount } = await getDB()
            .collection(this.quoteEnquiryCollectionName)
            .deleteOne({ _id: new ObjectId(id) });
        return deletedCount > 0;
    }
}
export default ContactAdminRepository;
