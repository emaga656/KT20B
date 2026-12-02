import mongoose from "mongoose";

export default async function connectDB() {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/recipe";
    await mongoose.connect(mongoUri);
    console.log("MongoDB успешно подключен");
  } catch (err) {
    console.error("Ошибка при подключении к MongoDB:", err.message);
    process.exit(1);
  }
}
