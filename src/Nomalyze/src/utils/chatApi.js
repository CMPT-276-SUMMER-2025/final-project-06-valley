// Chat API utility functions
// Replace these with your actual AI API implementation

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://your-api-endpoint.com';
const API_KEY = process.env.REACT_APP_API_KEY;

/**
 * Send a message to the AI API
 * @param {string} message - The user's message
 * @param {Array} conversationHistory - Previous messages for context
 * @returns {Promise<Object>} - AI response
 */
export const sendMessageToAI = async (message, conversationHistory = []) => {
  // try {
  //   const response = await fetch(`${API_BASE_URL}/chat`, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'Authorization': `Bearer ${API_KEY}`,
  //     },
  //     body: JSON.stringify({
  //       message,
  //       conversationHistory,
  //       // Add any other parameters your API needs
  //       model: 'gpt-3.5-turbo', // or your preferred model
  //       maxTokens: 150,
  //       temperature: 0.7,
  //     }),
  //   });

  //   if (!response.ok) {
  //     throw new Error(`API request failed: ${response.status}`);
  //   }

  //   const data = await response.json();
  //   return {
  // Mock response for development (no API key needed)
  return new Promise((resolve) => {
    setTimeout(() => {
      const responses = [
        "I understand you're asking about that. Let me help you with that.",
        "That's an interesting question! Here's what I can tell you about it.",
        "I'm here to help! Could you provide more details about your question?",
        "Thanks for reaching out. I'm working on getting you the best answer.",
        "I appreciate your message. Let me assist you with that."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      resolve({
        success: true,
        message: randomResponse,
        timestamp: new Date(),
      });
    }, 1000); // Simulate network delay
  });
};

/**
 * Initialize the chat session
 * @returns {Promise<Object>} - Initial greeting message
 */
export const initializeChat = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/init`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    return {
      success: true,
      message: data.greeting || "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error initializing chat:', error);
    return {
      success: true,
      message: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    };
  }
};

/**
 * Get suggested responses for quick replies
 * @param {string} context - Current conversation context
 * @returns {Promise<Array>} - Array of suggested responses
 */
export const getSuggestedResponses = async (context = '') => {
  try {
    const response = await fetch(`${API_BASE_URL}/suggestions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ context }),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.suggestions || [];
  } catch (error) {
    console.error('Error getting suggestions:', error);
    return [];
  }
};

/**
 * Save conversation to local storage
 * @param {Array} messages - Array of message objects
 */
export const saveConversation = (messages) => {
  try {
    localStorage.setItem('chatHistory', JSON.stringify(messages));
  } catch (error) {
    console.error('Error saving conversation:', error);
  }
};

/**
 * Load conversation from local storage
 * @returns {Array} - Array of message objects
 */
export const loadConversation = () => {
  try {
    const saved = localStorage.getItem('chatHistory');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Error loading conversation:', error);
    return [];
  }
};

/**
 * Clear conversation history
 */
export const clearConversation = () => {
  try {
    localStorage.removeItem('chatHistory');
  } catch (error) {
    console.error('Error clearing conversation:', error);
  }
}; 