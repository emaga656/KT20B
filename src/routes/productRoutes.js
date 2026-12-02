import { Router } from "express";
import RecipeController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", RecipeController.GetAll);
router.get("/:id", RecipeController.GetById);
router.post("/", auth.authUser, RecipeController.Create);
router.patch("/:id", auth.authUser, RecipeController.Update);
router.delete("/:id", auth.authUser, RecipeController.Delete);

export default router;
