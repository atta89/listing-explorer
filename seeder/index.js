import { MongoClient, ObjectId, Long } from "mongodb";
import fs from "fs";

const mongoUrl = "mongodb://mongo:27017/";
const dbName = "listing_explorer";
const collectionName = "listings";

function normalizeDoc(doc) {
  // Make a shallow copy so we don’t mutate a const
  const newDoc = { ...doc };

  for (const key in newDoc) {
    if (newDoc[key] && typeof newDoc[key] === "object") {
      // Handle ObjectId
      if (newDoc[key].$oid) {
        newDoc[key] = new ObjectId(newDoc[key].$oid);
      }
      // Handle Long
      else if (newDoc[key].$numberLong) {
        newDoc[key] = Long.fromString(newDoc[key].$numberLong);
      }
      // Handle GeoJSON coordinate
      else if (
        newDoc[key].type === "Point" &&
        Array.isArray(newDoc[key].coordinates)
      ) {
        newDoc[key].coordinates = newDoc[key].coordinates.map(c => parseFloat(c));
      }
      // Handle picture_urls
      else if (key === "picture_urls" && Array.isArray(newDoc[key])) {
        newDoc[key] = newDoc[key].map((url) => url.toString());
      }
      // Handle nested objects (recursively)
      else {
        newDoc[key] = normalizeDoc(newDoc[key]);
      }
    }
  }
  return newDoc;
}

async function seed() {
  const client = new MongoClient(mongoUrl);

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    let jsonData = JSON.parse(fs.readFileSync("data.json", "utf8"));
    jsonData = jsonData.map((d) => normalizeDoc(d));

    const count = await collection.countDocuments();
    if (count === 0) {
      const result = await collection.insertMany(jsonData);
      console.log(`📥 Inserted ${result.insertedCount} documents`);

      // ✅ Create indexes
      await collection.createIndex({ dp_id: 1 });
      console.log("✅ Index created on dp_id");

      await collection.createIndex({ coordinate: "2dsphere" });
      console.log("✅ 2dsphere index created on coordinate");
    } else {
      console.log("⚡ Data already exists, skipping insert");
    }
  } catch (err) {
    console.error("❌ Error seeding data:", err);
  } finally {
    await client.close();
    console.log("👋 Seeder finished, shutting down");
  }
}

seed();
