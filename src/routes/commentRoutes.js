const express = require('express');
const commentController = require('../controllers/commentController');
const authenticate = require('../middlewares/authenticate');
const validateRequest = require('../middlewares/validateRequest');
const { createCommentSchema } = require('../validators/commentValidator');

const router = express.Router({ mergeParams: true });

router.post('/', authenticate, validateRequest(createCommentSchema), commentController.create);
router.get('/', commentController.getByTopicId);

module.exports = router;
