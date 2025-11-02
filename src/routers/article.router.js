import { Router } from "express";
import { getAllArticleController, getArticleController, createArticleController, updateArticleController, deleteArticleController, addTagToArticleController, removeTagFromArticleController } from "../controllers/article.controller.js";

const articleRouter = Router();

articleRouter.get("/", getAllArticleController);
articleRouter.get("/:id", getArticleController);
articleRouter.post("/", createArticleController);
articleRouter.put("/:id", updateArticleController);
articleRouter.delete("/:id", deleteArticleController);


articleRouter.post("/:id/tags/:tagId", addTagToArticleController);
articleRouter.delete("/:id/tags/:tagId", removeTagFromArticleController);

export default articleRouter;