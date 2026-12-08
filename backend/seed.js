// Adds sample hubs (safe to run more than once): npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Hub = require("./models/Hub");

const hubs = [
  { name: "Vadodara Central Hub", city: "Vadodara" },
  { name: "Ahmedabad Hub", city: "Ahmedabad" },
  { name: "Surat Hub", city: "Surat" }
];

(async () => {
  await connectDB();
  for (const hub of hubs) {
    await Hub.updateOne({ name: hub.name }, { $setOnInsert: hub }, { upsert: true });
  }
  console.log("Hubs seeded");
  await mongoose.disconnect();
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
