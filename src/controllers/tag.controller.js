import { getAllTag, getTagById, createTag, updateTag, deleteTag } from "../services/tag.service.js";
import HttpError from "../utils/HttpError.js";
import validateBody from "../utils/validateBody.js";
import { TagSchema } from "../schemas/tag.schemas.js";



export const getAllTagController = async (_req, res) => {
  const result = await getAllTag();
  res.json(result);
};
export const getTagController = async (req, res) => {
  const result = await getTagById(req.params.id);
  if (!result) throw new HttpError(404, "Tag not found");
  res.json(result);
};
export const createTagController = async (req, res) => {
  const data = validateBody(TagSchema, req.body);
  const result = await createTag(req.body);
  res.status(201).json(result);
};
export const updateTagController = async (req, res) => {
  const data = validateBody(TagSchema.partial(), req.body);
  const result = await updateTag(req.params.id, req.body);
  if (!result) throw new HttpError(404, "Tag not found");
  res.json(result);
};
export const deleteTagController = async (req, res) => {
  const result = await deleteTag(req.params.id);
  if (!result) throw new HttpError(404, "Tag not found");
  res.json({ message: "Deleted", id: result._id });
};
export const addArticleToTagController = async (req, res) => {
  const result = await addArticleToTag(req.params.id, req.params.articleId);
  res.json(result);
};
export const removeArticleFromTagController = async (req, res) => {
  const result = await removeArticleFromTag(req.params.id, req.params.articleId);
  res.json(result);
};