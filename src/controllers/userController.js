const userService = require('../services/userService');

const userController = {
  async getProfile(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Profile retrieved successfully',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(parseInt(id));
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'User retrieved successfully',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateProfile(req, res, next) {
    try {
      const user = await userService.updateProfile(req.user.id, req.body);
      res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Profile updated successfully',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = userController;
