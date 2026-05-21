const express = require('express');
const userController = require('../controllers/userController');
const authenticate = require('../middlewares/authenticate');
const validateRequest = require('../middlewares/validateRequest');
const { updateProfileSchema } = require('../validators/userValidator');

const router = express.Router();

router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, validateRequest(updateProfileSchema), userController.updateProfile);
router.get('/:id', authenticate, userController.getUserById);

module.exports = router;
