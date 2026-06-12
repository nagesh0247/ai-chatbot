const Chat = require('../models/Chat');
const { getAIResponse } = require('../services/geminiService');
const mongoose = require('mongoose');

/**
 * @desc    Send a new message, generate AI response, save in MongoDB
 * @route   POST /api/chat
 * @access  Public
 */
const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    // 1. Central Request Validation
    if (!message || typeof message !== 'string' || message.trim() === '') {
      res.status(400);
      const err = new Error('Message content is required and must be a valid string');
      err.code = 'INVALID_REQUEST';
      throw err;
    }

    // 2. Fetch history for career advice context
    const chatHistory = await Chat.find().sort({ timestamp: 1 });

    // 3. Get response from Gemini service (with local mock fallbacks)
    const aiResponse = await getAIResponse(message, chatHistory);

    // 4. Save User query to MongoDB
    const userChat = new Chat({
      role: 'user',
      message: message.trim(),
    });
    await userChat.save();

    // 5. Save AI reply to MongoDB
    const aiChat = new Chat({
      role: 'model',
      message: aiResponse,
    });
    await aiChat.save();

    // 6. Return standard success format
    res.status(200).json({
      success: true,
      message: "Response generated successfully",
      data: {
        userMessage: userChat,
        aiMessage: aiChat,
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all chat messages
 * @route   GET /api/history
 * @access  Public
 */
const getHistory = async (req, res, next) => {
  try {
    const history = await Chat.find().sort({ timestamp: 1 });
    res.status(200).json({
      success: true,
      message: "History retrieved successfully",
      data: {
        history,
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Clear all chats
 * @route   DELETE /api/history
 * @access  Public
 */
const clearHistory = async (req, res, next) => {
  try {
    await Chat.deleteMany({});
    res.status(200).json({
      success: true,
      message: "Chat history cleared successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Check service health status
 * @route   GET /api/health
 * @access  Public
 */
const getHealthCheck = async (req, res, next) => {
  try {
    const dbStatus = mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected';
    const aiStatus = process.env.GEMINI_API_KEY ? 'Ready' : 'Not Configured';

    res.status(200).json({
      status: dbStatus === 'Connected' && aiStatus === 'Ready' ? 'OK' : 'WARNING',
      database: dbStatus,
      ai: aiStatus,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a specific message by ID
 * @route   DELETE /api/history/:id
 * @access  Public
 */
const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Chat.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendMessage,
  getHistory,
  clearHistory,
  getHealthCheck,
  deleteMessage,
};
