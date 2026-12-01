import "dotenv/config";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI);

let db;

export async function connectDB() {
  try {
    await client.connect();
    db = client.db("chatApp");
    console.log("MongoDB Connected");

    return db;
  } catch (err) {
    console.error(err);
  }
}
