const recommendationService = require('../services/recommendationService');

const recommendationController = {
  async getRecommendations(req, res, next) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const recommendations = await recommendationService.getRecommendations(
        req.user.id,
        limit
      );
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Recommendations retrieved successfully',
        data: recommendations,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = recommendationController;
