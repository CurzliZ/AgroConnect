const express = require('express');
const cropController = require('../controllers/cropController');
const router = express.Router();

router.post('/recommend', cropController.recommendCrops);
router.get('/:cropName', cropController.getCropDetails);

module.exports = router;
