import {
  createPublisher,
  listPublishers,
  getPublisherById,
  updatePublisher,
  deletePublisher,
} from "../services/publisher.service.js";
import HttpError from "../utils/HttpError.js";
import validateBody from "../utils/validateBody.js";
import { publisherSchema } from "../schemas/publisher.schemas.js";



export const listPublishersController = async (_req, res) => {
  const result = await listPublishers();
  res.json(result);
};

export const getPublisherController = async (req, res) => {
  const result = await getPublisherById(req.params.id);
  if (!result) throw new HttpError(404, "Publisher not found");
  res.json(result);
};

export const createPublisherController = async (req, res) => {
  const data = validateBody(publisherSchema, req.body);
  const result = await createPublisher(req.body);
  res.status(201).json(result);
};

export const updatePublisherController = async (req, res) => {
  const data = validateBody(publisherSchema.partial(), req.body); 
  const result = await updatePublisher(req.params.id, req.body);
  if (!result) throw new HttpError(404, "Publisher not found");
  res.json(result);
};

export const deletePublisherController = async (req, res) => {
  const result = await deletePublisher(req.params.id);
  if (!result) throw new HttpError(404, "Publisher not found");
  res.json({ message: "Deleted", id: result._id });
};