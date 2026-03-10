const mongoose = require("mongoose");

const connectDB = async () => {
  try {

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Database connected successfully");
    // use the documented variable name, fall back to the old one if present
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;