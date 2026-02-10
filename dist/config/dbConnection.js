import { MongoClient } from "mongodb";
let db;
let client;
export const connectMongo = async () => {
    if (db)
        return db;
    client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    console.log("MongoDB is connected...");
    db = client.db(process.env.DB_NAME);
    return db;
};
export const getDB = () => {
    if (!db) {
        throw new Error("Database not initialized. Call connectMongo first.");
    }
    return db;
};
