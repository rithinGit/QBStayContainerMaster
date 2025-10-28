const express = require('express');
const router = express.Router();
const paramsAttachController = require('../controllers/paramsAttachController');

////Get attribute item data based on category
router.post('/', paramsAttachController.paramsAttachForward);

module.exports = router;