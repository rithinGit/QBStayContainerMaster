const express = require('express');
const router = express.Router();
const bookingMaster = require('../controllers/bookingMasterController');
const verifyAttachUserToken = require('../middleware/verifyAttachUserToken');

////Get booking price
router.post('/booking_price', bookingMaster.bookingPriceInfo);
////Start booking here
router.post('/create_booking',verifyAttachUserToken, bookingMaster.createBooking);
////

module.exports = router;
