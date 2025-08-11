const express = require('express');
const router = express.Router();
const listingController = require('../controllers/listingController');

////Get main listing here
router.post('/', listingController.mainListingData);

module.exports = router;
