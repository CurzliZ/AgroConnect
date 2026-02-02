const express = require('express');
const pricesController = require('../controllers/pricesController');
const router = express.Router();

router.get('/', pricesController.getCropPrices);
router.get('/all', pricesController.getAllPrices);
router.get('/trends', pricesController.getPriceTrends);

module.exports = router;
