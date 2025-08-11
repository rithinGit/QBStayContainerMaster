const express = require('express');
const router = express.Router();
const detailPageController = require('../controllers/detailPageController');

////Get detail page data
router.post('/', detailPageController.detilPageListingData);

module.exports = router;
