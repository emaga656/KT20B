import express from "express";
import connectDB from "./src/config/db.js";
import productRoutes from "./src/routes/productRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

const app = express();
app.use(express.json());

app.use("/api", userRoutes);
app.use("/api/recipes", productRoutes);

const PORT = process.env.PORT || 6000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
  });
});
