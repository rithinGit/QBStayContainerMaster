const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

////Get attribute item data based on category
router.post('/', categoryController.categoryBasedSubCategory);

module.exports = router;