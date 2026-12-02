import Recipe from "../models/Product.js";

class RecipeController {
  async GetAll(req, res) {
    try {
      const recipes = await Recipe.find().populate("userId", "firstName lastName avatar").sort({ createdAt: -1 });
      return res.status(200).json(recipes);
    } catch (err) {
      return res.status(500).json({ message: "Ошибка при получении рецептов", error: err.message });
    }
  }

  async GetById(req, res) {
    try {
      const recipe = await Recipe.findById(req.params.id).populate("userId", "firstName lastName avatar");
      if (!recipe) return res.status(404).json({ message: "Рецепт не найден" });
      return res.status(200).json(recipe);
    } catch (err) {
      return res.status(400).json({ message: "Некорректный ID рецепта", error: err.message });
    }
  }

  async Create(req, res) {
    try {
      const { title, ingredients, steps, cookingTime, image } = req.body;
      if (!title || !Array.isArray(ingredients) || !Array.isArray(steps) || !cookingTime) {
        return res.status(400).json({ message: "Укажите title, ingredients (массив), steps (массив) и cookingTime" });
      }
      const recipe = await Recipe.create({ title, ingredients, steps, cookingTime, image: image || "", userId: req.user._id });
      return res.status(201).json(recipe);
    } catch (err) {
      return res.status(400).json({ message: "Ошибка при создании рецепта", error: err.message });
    }
  }

  async Update(req, res) {
    try {
      const { title, ingredients, steps, cookingTime, image } = req.body;
      const updateData = {};
      if (title !== undefined) updateData.title = title;
      if (ingredients !== undefined) updateData.ingredients = ingredients;
      if (steps !== undefined) updateData.steps = steps;
      if (cookingTime !== undefined) updateData.cookingTime = cookingTime;
      if (image !== undefined) updateData.image = image;

      const recipe = await Recipe.findOneAndUpdate(
        { _id: req.params.id, userId: req.user._id }, updateData,
        { new: true, runValidators: true }
      );
      if (!recipe) return res.status(404).json({ message: "Рецепт не найден или у вас нет прав на его изменение" });
      return res.status(200).json({ message: "Рецепт успешно обновлен", recipe });
    } catch (err) {
      return res.status(400).json({ message: "Ошибка при обновлении рецепта", error: err.message });
    }
  }

  async Delete(req, res) {
    try {
      const recipe = await Recipe.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
      if (!recipe) return res.status(404).json({ message: "Рецепт не найден или у вас нет прав на его удаление" });
      return res.status(200).json({ message: "Рецепт успешно удален", recipe });
    } catch (err) {
      return res.status(400).json({ message: "Ошибка при удалении рецепта", error: err.message });
    }
  }
}

export default new RecipeController();
