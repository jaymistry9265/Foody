const express = require('express');
const { login, signup, google } = require('../controllers/user');
const router = express.Router();

router.post('/login',login);
router.post('/signup',signup);
router.post('/google',google);


module.exports = router;