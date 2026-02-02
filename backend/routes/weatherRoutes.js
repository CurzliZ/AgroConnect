const express = require('express');
const weatherController = require('../controllers/weatherController');
const router = express.Router();

router.get('/', weatherController.getWeather);
router.get('/alerts', weatherController.getAlerts);

module.exports = router;
