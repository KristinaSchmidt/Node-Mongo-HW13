import {
  createMagazine,
  listMagazines,
  listMagazinesByPublisher,
  getMagazineById,
  updateMagazine,
  deleteMagazine,
} from "../services/magazine.service.js";
import HttpError from "../utils/HttpError.js";
import validateBody from "../utils/validateBody.js";
import { magazineSchema } from "../schemas/magazine.schemas.js";


export const listMagazinesController = async (req, res) => {
  const { publisherId } = req.query;
  const result = publisherId
    ? await listMagazinesByPublisher(publisherId)
    : await listMagazines();
  res.json(result);
};

export const getMagazineController = async (req, res) => {
  const result = await getMagazineById(req.params.id);
  if (!result) throw new HttpError(404, "Magazine not found");
  res.json(result);
};

export const createMagazineController = async (req, res) => {
  const data = validateBody(magazineSchema, req.body);
  const result = await createMagazine(req.body);
  res.status(201).json(result);
};

export const updateMagazineController = async (req, res) => {
  const data = validateBody(magazineSchema.partial(), req.body);
  const result = await updateMagazine(req.params.id, req.body);
  if (!result) throw new HttpError(404, "Magazine not found");
  res.json(result);
};

export const deleteMagazineController = async (req, res) => {
  const result = await deleteMagazine(req.params.id);
  if (!result) throw new HttpError(404, "Magazine not found");
  res.json({ message: "Deleted", id: result._id });
};