const express = require('express');
const topicController = require('../controllers/topicController');
const authenticate = require('../middlewares/authenticate');
const validateRequest = require('../middlewares/validateRequest');
const { createTopicSchema, updateTopicSchema } = require('../validators/topicValidator');

const router = express.Router();

router.post('/', authenticate, validateRequest(createTopicSchema), topicController.create);
router.get('/', topicController.getAll);
router.get('/:id', topicController.getById);
router.put('/:id', authenticate, validateRequest(updateTopicSchema), topicController.update);
router.delete('/:id', authenticate, topicController.delete);
router.post('/:id/like', authenticate, topicController.like);
router.delete('/:id/like', authenticate, topicController.unlike);

module.exports = router;
