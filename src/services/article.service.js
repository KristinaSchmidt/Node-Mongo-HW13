import Article from "../db/models/Article.js";
import Tag from "../db/models/Tag.js"

export function getAllArticle () {
    return Article.find();
}


export function getArticleById(id) {
    return Article.findById(id);
}

export const createArticle = async (data) => {
  const article = await Article.create(data);
  if (Array.isArray(data.tags) && data.tags.length) {
    await Tag.updateMany(
      { _id: { $in: data.tags } },
      { $addToSet: { articles: article._id } }
    );
  }
  return article;
};


export function updateArticle(id, data) {
    return Article.findByIdAndUpdate(id, data, { new: true}).populate("tags");
}

export function deleteArticle(id) {
    return Article.findByIdAndDelete(id);
}

export const addTagToArticle = async (articleId, tagId) => {
  const updated = await Article.findByIdAndUpdate(
    articleId,
    { $addToSet: { tags: tagId } },
    { new: true }
  ).populate("tags");

  if (updated) {
    await Tag.findByIdAndUpdate(tagId, { $addToSet: { articles: articleId } });
  }
  return updated;
};


export const removeTagFromArticle = async (articleId, tagId) => {
  const updated = await Article.findByIdAndUpdate(
    articleId,
    { $pull: { tags: tagId } },
    { new: true }
  ).populate("tags");

  if (updated) {
    await Tag.findByIdAndUpdate(tagId, { $pull: { articles: articleId } });
  }
  return updated;
};