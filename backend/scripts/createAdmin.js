// backend/scripts/createAdmin.js
// load environment variables so connectDB can read MONGODB_URI
require('dotenv').config();

const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../models/User");

async function run() {
  await connectDB();
  console.log('Connected to database, checking for existing admin...');

  const existing = await User.findOne({ email: "admin@example.com" });
  if (existing) {
    console.log("Admin already exists");
    process.exit();
  }

  const hashed = await bcrypt.hash("YourSecurePassword!", 10);
  await User.create({
    name: "Site Administrator",
    email: "admin@example.com",
    password: hashed,
    role: "admin",
  });
  console.log("Admin user created");
  process.exit();
}

run().catch(console.error);