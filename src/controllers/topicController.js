const topicService = require('../services/topicService');

const topicController = {
  async create(req, res, next) {
    try {
      const topic = await topicService.create(req.body, req.user.id);
      res.status(201).json({
        success: true,
        statusCode: 201,
        message: 'Topic created successfully',
        data: topic,
      });
    } catch (error) {
      next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await topicService.getAll(page, limit);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Topics retrieved successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const topic = await topicService.getById(parseInt(id));
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Topic retrieved successfully',
        data: topic,
      });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const topic = await topicService.update(parseInt(id), req.body, req.user.id);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Topic updated successfully',
        data: topic,
      });
    } catch (error) {
      next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const result = await topicService.delete(parseInt(id), req.user.id);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: result.message,
        data: null,
      });
    } catch (error) {
      next(error);
    }
  },

  async like(req, res, next) {
    try {
      const { id } = req.params;
      const result = await topicService.like(parseInt(id), req.user.id);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: result.message,
        data: null,
      });
    } catch (error) {
      next(error);
    }
  },

  async unlike(req, res, next) {
    try {
      const { id } = req.params;
      const result = await topicService.unlike(parseInt(id), req.user.id);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: result.message,
        data: null,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = topicController;
