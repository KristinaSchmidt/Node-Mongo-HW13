import { Router } from "express";
import {
  createMagazineController,
  listMagazinesController,
  getMagazineController,
  updateMagazineController,
  deleteMagazineController,
} from "../controllers/magazine.controller.js";

const magazineRouter = Router();

magazineRouter.get("/", listMagazinesController);
magazineRouter.get("/:id", getMagazineController);
magazineRouter.post("/", createMagazineController);
magazineRouter.put("/:id", updateMagazineController);
magazineRouter.delete("/:id", deleteMagazineController);

export default magazineRouter;