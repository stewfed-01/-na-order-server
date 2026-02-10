import { Db } from "mongodb";

export async function createOrderIndexes(db: Db) {
  await db
    .collection("orders")
    .createIndex({ trackingId: 1 }, { unique: true });

  console.log("Index got created...");
}
