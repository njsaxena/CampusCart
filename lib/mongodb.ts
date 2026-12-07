import { MongoClient } from "mongodb";
import mongoose from "mongoose";

// grab mongodb connection string from env
const uri = process.env.MONGODB_URI!;
if (!uri) throw new Error("missing MONGODB_URI in .env.local");

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// reuse connection across hot reloads in dev
if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
}
clientPromise = global._mongoClientPromise;

export default clientPromise;

// connect mongoose for profile and listing queries
export async function connectDB() {
    if (mongoose.connection.readyState >= 1) return;
    if (mongoose.connection.readyState === 2) {
        await mongoose.connection.asPromise();
        return;
    }

    await mongoose.connect(uri);
}