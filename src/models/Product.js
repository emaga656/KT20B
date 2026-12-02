import mongoose from "mongoose";

// Файл сохранен под исходным именем Product.js, модель называется Recipe.
const recipeSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Название рецепта обязательно"], trim: true },
  ingredients: { type: [String], required: [true, "Список ингредиентов обязателен"] },
  steps: { type: [String], required: [true, "Шаги приготовления обязательны"] },
  cookingTime: { type: String, required: [true, "Время приготовления обязательно"], trim: true },
  image: { type: String, default: "" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Recipe", recipeSchema);
