const express = require('express');
const router = express.Router();
const bookingListingData = require('../controllers/bookingLIstingController');
const verifyAccessToken = require('../middleware/verifyAccessToken');

////Get booking listing here
//router.post('/', bookingListingData.bookingListingData);
//// ⛔ Block if token invalid or missing
router.post('/', verifyAccessToken, bookingListingData.bookingListingData);

module.exports = router;
