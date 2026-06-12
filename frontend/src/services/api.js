import axios from 'axios';

// Get base API URL from environment variables or fallback to localhost
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends a message to the backend chat API
 * @param {string} message - User query message
 * @returns {Promise<object>} Inner data object with user and AI messages
 */
export const sendMessage = async (message) => {
  try {
    const response = await apiClient.post('/chat', { message });
    return response.data.data; // Returns { userMessage, aiMessage }
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to send message to the server'
    );
  }
};

/**
 * Retrieves the full chat history from the database
 * @returns {Promise<object>} Inner data object containing { history }
 */
export const getHistory = async () => {
  try {
    const response = await apiClient.get('/history');
    return response.data.data; // Returns { history }
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to retrieve chat history'
    );
  }
};

/**
 * Deletes all conversations from the database
 * @returns {Promise<object>} Clean confirmation response
 */
export const clearHistory = async () => {
  try {
    const response = await apiClient.delete('/history');
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to clear chat history'
    );
  }
};

/**
 * Deletes a specific message by ID from the database
 * @param {string} id - Message MongoDB object ID
 * @returns {Promise<object>} Delete confirmation response
 */
export const deleteMessage = async (id) => {
  try {
    const response = await apiClient.delete(`/history/${id}`);
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to delete message'
    );
  }
};

const api = {
  sendMessage,
  getHistory,
  clearHistory,
  deleteMessage,
};

export default api;
