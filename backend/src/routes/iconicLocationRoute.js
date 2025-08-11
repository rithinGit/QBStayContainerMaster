const express = require('express');
const router = express.Router();
const iconicPlaceController = require('../controllers/iconicPlaceController');

////Get attribute item data based on category
router.post('/', iconicPlaceController.iconicPlaceListingData);

module.exports = router;