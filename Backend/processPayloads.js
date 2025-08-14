import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import fs from "fs";
import { MongoClient } from "mongodb";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is missing from .env file");
  process.exit(1);
}

const client = new MongoClient(process.env.MONGO_URI);
const dbName = "whatsapp";
const collectionName = "webhook_payloads";

// Function to process all JSON payload files
async function processPayloads() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    const payloadDir = path.join(__dirname, "payloads");

    if (!fs.existsSync(payloadDir)) {
      console.error(`❌ Directory not found: ${payloadDir}`);
      return;
    }

    const files = fs.readdirSync(payloadDir).filter((f) => f.endsWith(".json"));

    for (const file of files) {
      const filePath = path.join(payloadDir, file);
      const rawData = fs.readFileSync(filePath, "utf-8");
      const jsonData = JSON.parse(rawData);

      // Use _id from the payload if available, else create one from filename
      const id = jsonData._id || file.replace(".json", "");

      // Upsert into MongoDB (update if exists, insert if not)
      const result = await collection.updateOne(
        { _id: id },
        { $set: jsonData },
        { upsert: true }
      );

      console.log(`📦 Processed ${file} → ${result.upsertedId ? "Inserted" : "Updated"}`);
    }

    console.log("✅ All payloads processed.");
  } catch (err) {
    console.error("❌ Error processing payloads:", err);
  } finally {
    await client.close();
    console.log("🔌 MongoDB connection closed.");
  }
}

processPayloads();
