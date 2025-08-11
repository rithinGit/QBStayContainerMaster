const express = require('express');
const router = express.Router();
const homePageController = require('../controllers/homePageController');

////Get main listing here
router.post('/', homePageController.homePageListingEntries);

module.exports = router;
