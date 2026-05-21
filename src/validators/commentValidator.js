const Joi = require('joi');

const createCommentSchema = Joi.object({
  content: Joi.string().min(1).max(5000).required().messages({
    'string.min': 'Comment cannot be empty',
    'string.max': 'Comment must not exceed 5000 characters',
    'any.required': 'Content is required',
  }),
});

module.exports = {
  createCommentSchema,
};
