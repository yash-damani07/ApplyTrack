
import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error(
      "MONGO_URI is not set. Copy backend/.env.example to backend/.env and add your MongoDB connection string."
    );
  }

  try {
    const connection = await mongoose.connect(
      process.env.MONGO_URI,
      {
        dbName: "applytrack",
        serverSelectionTimeoutMS: 10000
      }
    );

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
