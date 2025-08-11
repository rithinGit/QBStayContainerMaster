const express = require('express');
const router = express.Router();
const loginFromHere = require('../controllers/authController');

////Get credintial and login from here
router.post('/login', loginFromHere.loginFromHere);
////Refresh the token using refresh token
router.post('/refresh', loginFromHere.refreshUserToken);
////Logout the session based refresh token
router.post('/logout', loginFromHere.logoutUserSession);
////

module.exports = router;