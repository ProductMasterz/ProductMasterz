const mongoose = require("mongoose");
const Joi = require("joi");

const ArticlePageSchema = new mongoose.Schema({
  pageUrlName: {
    type: String,
    required: true,
    trim: true,
  },
  tabId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tab",
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  lang: {
    type: String,
    required: true,
    trim: true,
  },
  order: {
    type: Number,
    required: true,
    min: 1,
  },
  navbar: [
    {
      text: String,
      link: String,
    },
  ],
  header: {
    title: String,
    description: String,
    imageUrl: String,
  },
  content: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["published", "draft"],
    default: "draft",
  },
});

ArticlePageSchema.index({ pageUrlName: 1, lang: 1 }, { unique: true });
ArticlePageSchema.index(
  { pageUrlName: 1, name: 1, order: 1 },
  { unique: true }
);

function validateCreatePage(object) {
  const schema = Joi.object({
    pageUrlName: Joi.string().trim().required(),
    name: Joi.string().trim().required(),
    tabId: Joi.string().id(),
    lang: Joi.string().trim().required(),
    navbar: Joi.array().items(
      Joi.object({
        text: Joi.string().required(),
        link: Joi.string().required(),
      })
    ),
    header: Joi.object({
      title: Joi.string(),
      description: Joi.string(),
      imageUrl: Joi.string(),
    }).required(),
    content: Joi.string().required(),
    status: Joi.string().valid("published", "draft"),
  });
  return schema.validate(object);
}

function validateUpdatePage(object) {
  const schema = Joi.object({
    pageUrlName: Joi.string().trim(),
    name: Joi.string().trim(),
    lang: Joi.string().trim(),
    tabId: Joi.string().id(),
    navbar: Joi.array().items(
      Joi.object({
        text: Joi.string().required(),
        link: Joi.string().required(),
      })
    ),
    header: Joi.object({
      title: Joi.string(),
      description: Joi.string(),
      imageUrl: Joi.string(),
    }),
    content: Joi.string(),
    status: Joi.string().valid("published", "draft"),
  });
  return schema.validate(object);
}

const ArticlePage = mongoose.model("ArticlePage", ArticlePageSchema);

module.exports = {
  ArticlePage,
  validateCreatePage,
  validateUpdatePage,
};
