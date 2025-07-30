// Chat API utility functions for Google AI Studio
// Make sure to set VITE_API_KEY in your .env file

const API_KEY = import.meta.env.VITE_API_KEY;
const MODEL_NAME = 'gemini-1.5-flash'; // or 'gemini-1.5-pro' for more advanced features

/**
 * Send a message to Google AI Studio API
 * @param {string} message - The user's message
 * @param {Array} conversationHistory - Previous messages for context
 * @returns {Promise<Object>} - AI response
 */
export const sendMessageToAI = async (message, conversationHistory = []) => {
  try {
    // Format conversation history for Google AI Studio
    const contents = [];
    
    // SYSTEM PROMPT - Customize this to change AI behavior
    const systemPrompt = `You are a helpful AI assistant for a nutrition and meal planning app called Nomalyze. 
    
Your role is to:
- Help users with nutrition advice and meal planning
- Provide helpful tips about healthy eating
- Answer questions about food, calories, and nutrition
- Be friendly, encouraging, and supportive
- Keep responses concise as much as possible but informative
- Focus on practical, actionable advice

Always be positive and encouraging about users' health goals.`;

    // Add system prompt as the first message
    contents.push({
      role: 'user',
      parts: [{ text: systemPrompt }]
    });
    
    // Add conversation history
    conversationHistory.forEach(msg => {
      contents.push({
        role: msg.role || (msg.isUser ? 'user' : 'model'),
        parts: [{ text: msg.message }]
      });
    });
    
    // Add current message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    console.log('Sending request to Google AI Studio:', {
      model: MODEL_NAME,
      contents: contents,
      hasApiKey: !!API_KEY
    });

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: contents,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Google AI Studio API error:', errorData);
      throw new Error(`API request failed: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    console.log('Google AI Studio response:', data);
    
    // Extract the response text from Google AI Studio format
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm here to help!";
    
    return {
      success: true,
      message: aiResponse,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error sending message to AI:', error);
    
    // Fallback to mock response if API is not available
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
  }
};

/**
 * Initialize the chat session
 * @returns {Promise<Object>} - Initial greeting message
 */
export const initializeChat = async () => {
  return {
    success: true,
    message: "Hello! I'm your AI assistant powered by Google AI Studio. How can I help you today?",
    timestamp: new Date(),
  };
};

/**
 * Get suggested responses for quick replies
 * @param {string} context - Current conversation context
 * @returns {Promise<Array>} - Array of suggested responses
 */
export const getSuggestedResponses = async (context = '') => {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          role: 'user',
          parts: [{ text: context }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API request failed: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    const suggestions = data.candidates?.[0]?.content?.parts?.[0]?.text || [];
    return Array.isArray(suggestions) ? suggestions : [suggestions];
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