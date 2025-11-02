import { Router } from "express";
import {
  createPublisherController,
  listPublishersController,
  getPublisherController,
  updatePublisherController,
  deletePublisherController,
} from "../controllers/publisher.controller.js";

const publisherRouter = Router();

publisherRouter.get("/", listPublishersController);
publisherRouter.get("/:id", getPublisherController);
publisherRouter.post("/", createPublisherController);
publisherRouter.put("/:id", updatePublisherController);
publisherRouter.delete("/:id", deletePublisherController);

export default publisherRouter;