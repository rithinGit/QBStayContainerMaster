const express = require('express');
const router = express.Router();
const attributeItemController = require('../controllers/attributeItemController');

////Get attribute item data based on category
router.post('/', attributeItemController.attributeItmeDataSets);

module.exports = router;
