const Joi = require('joi');

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(100).messages({
    'string.min': 'Name must be at least 2 characters',
    'string.max': 'Name must not exceed 100 characters',
  }),
  interests: Joi.array().items(Joi.string()).messages({
    'array.base': 'Interests must be an array',
  }),
});

module.exports = {
  updateProfileSchema,
};
