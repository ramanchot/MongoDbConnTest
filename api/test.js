// /api/test.js
import { MongoClient } from "mongodb";

// Use a global variable to cache the client across requests
let client;
let clientPromise;

if (!global._mongoClientPromise) {
  client = new MongoClient(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  global._mongoClientPromise = client.connect();
}

clientPromise = global._mongoClientPromise;

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db("RamanDB"); // your DB name
    const collection = db.collection("A94"); // your collection name

    // Count documents just as a simple test
    const count = await collection.countDocuments();

    return res.status(200).json({ success: true, count });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
