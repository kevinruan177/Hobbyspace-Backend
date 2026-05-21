const commentService = require('../services/commentService');

const commentController = {
  async create(req, res, next) {
    try {
      const { id } = req.params;
      const comment = await commentService.create(parseInt(id), req.body, req.user.id);
      res.status(201).json({
        success: true,
        statusCode: 201,
        message: 'Comment created successfully',
        data: comment,
      });
    } catch (error) {
      next(error);
    }
  },

  async getByTopicId(req, res, next) {
    try {
      const { id } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await commentService.getByTopicId(parseInt(id), page, limit);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Comments retrieved successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = commentController;
