const express = require('express');
const recommendationController = require('../controllers/recommendationController');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.get('/', authenticate, recommendationController.getRecommendations);

module.exports = router;
