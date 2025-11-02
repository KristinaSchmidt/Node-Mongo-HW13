import { getAllArticle, getArticleById, createArticle, updateArticle, deleteArticle, addTagToArticle, removeTagFromArticle } from "../services/article.service.js";
import HttpError from "../utils/HttpError.js";
import validateBody from "../utils/validateBody.js";
import { articleSchema } from "../schemas/article.schemas.js";


export const getAllArticleController = async (_req, res) => {
  const result = await getAllArticle();
  res.json(result);
};
export const getArticleController = async (req, res) => {
  const result = await getArticleById(req.params.id);
  if (!result) throw new HttpError(404, "Article not found");
  res.json(result);
};
export const createArticleController = async (req, res) => {
  const data = validateBody(articleSchema, req.body); 
  const result = await createArticle(req.body);
  res.status(201).json(result);
};
export const updateArticleController = async (req, res) => {
  const data = validateBody(articleSchema.partial(), req.body); 
  const result = await updateArticle(req.params.id, req.body);
  if (!result) throw new HttpError(404, "Article not found");
  res.json(result);
};
export const deleteArticleController = async (req, res) => {
  const result = await deleteArticle(req.params.id);
  if (!result) throw new HttpError(404, "Article not found");
  res.json({ message: "Deleted", id: result._id });
};
export const addTagToArticleController = async (req, res) => {
  const result = await addTagToArticle(req.params.id, req.params.tagId);
  res.json(result);
};
export const removeTagFromArticleController = async (req, res) => {
  const result = await removeTagFromArticle(req.params.id, req.params.tagId);
  res.json(result);
};