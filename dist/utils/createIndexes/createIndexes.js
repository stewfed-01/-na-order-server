export async function createOrderIndexes(db) {
    await db
        .collection("orders")
        .createIndex({ trackingId: 1 }, { unique: true });
    console.log("Index got created...");
}
