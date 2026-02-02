const express = require('express');
const schemesController = require('../controllers/schemesController');
const router = express.Router();

router.get('/', schemesController.getAllSchemes);
router.get('/search', schemesController.searchSchemes);
router.get('/:schemeId', schemesController.getSchemeDetails);

module.exports = router;
