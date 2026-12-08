require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const start = async () => {
  if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) {
    throw new Error("JWT_SECRET and MONGODB_URI must be set in backend/.env");
  }
  await connectDB();
  app.listen(PORT, () => console.log(`SwiftParcel backend running on port ${PORT}`));
};

start().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
