import { Router } from "express";
import { getAllTagController, getTagController, createTagController, updateTagController, deleteTagController, addArticleToTagController, removeArticleFromTagController } from "../controllers/tag.controller.js";




const tagRouter = Router();

tagRouter.get("/", getAllTagController);
tagRouter.get("/:id", getTagController);
tagRouter.post("/", createTagController);
tagRouter.put("/:id", updateTagController);
tagRouter.delete("/:id", deleteTagController);

tagRouter.post("/:id/articles/:articleId", addArticleToTagController);
tagRouter.delete("/:id/articles/:articleId", removeArticleFromTagController);

export default tagRouter;