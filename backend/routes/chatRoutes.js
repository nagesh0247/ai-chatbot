const express = require('express');
const router = express.Router();
const { sendMessage, getHistory, clearHistory, getHealthCheck, deleteMessage } = require('../controllers/chatController');

// Define chat routes
router.post('/chat', sendMessage);
router.get('/history', getHistory);
router.delete('/history', clearHistory);
router.delete('/history/:id', deleteMessage);
router.get('/health', getHealthCheck);

module.exports = router;
