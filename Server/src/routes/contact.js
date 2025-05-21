const express = require('express');
const router = express.Router();

const { sendContactMessage } = require('../controllers/contact');

// POST /contact/send-message
router.post('/send-message', sendContactMessage);

module.exports = router;
