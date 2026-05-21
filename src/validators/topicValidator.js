const Joi = require('joi');

const createTopicSchema = Joi.object({
  title: Joi.string().min(3).max(200).required().messages({
    'string.min': 'Title must be at least 3 characters',
    'string.max': 'Title must not exceed 200 characters',
    'any.required': 'Title is required',
  }),
  description: Joi.string().min(10).max(5000).required().messages({
    'string.min': 'Description must be at least 10 characters',
    'string.max': 'Description must not exceed 5000 characters',
    'any.required': 'Description is required',
  }),
  category: Joi.string().min(2).max(50).required().messages({
    'string.min': 'Category must be at least 2 characters',
    'any.required': 'Category is required',
  }),
});

const updateTopicSchema = Joi.object({
  title: Joi.string().min(3).max(200),
  description: Joi.string().min(10).max(5000),
  category: Joi.string().min(2).max(50),
});

module.exports = {
  createTopicSchema,
  updateTopicSchema,
};
