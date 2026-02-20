const express = require('express');
const { fetchChats, fetchMessages, accessChat } = require('../controllers/chatController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/').get(protect, fetchChats);
router.route('/').post(protect, accessChat);
router.route('/:id/messages').get(protect, fetchMessages);

module.exports = router;
