const mongoose = require("mongoose");

const mongoURI =
  "mongodb+srv://consoletamim_db_user:Fh8UdsQ5bkVG04nT@cluster0.0zaftth.mongodb.net/yourdb?retryWrites=true&w=majority&appName=Cluster0";

async function connectDB() {
  try {
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("Connected to DB");
  } catch (err) {
    console.error("Database connection failed: ", err);
    throw err;
  }
}

module.exports = connectDB;
