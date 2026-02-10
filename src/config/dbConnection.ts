import { Db, MongoClient } from "mongodb";




let db: Db;
let client: MongoClient;


export const connectMongo = async (): Promise<Db> => {


    if (db) return db;



    client = new MongoClient(process.env.MONGO_URI!);
    await client.connect();

    console.log("MongoDB is connected...")
    db = client.db(process.env.DB_NAME!);

    return db
}

export const getDB = (): Db => {
    if (!db) {
        throw new Error("Database not initialized. Call connectMongo first.");
    }
    return db;
};
