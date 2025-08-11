const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');

////Get attribute item data based on category
router.post('/', locationController.locationSerchDataForward);

module.exports = router;