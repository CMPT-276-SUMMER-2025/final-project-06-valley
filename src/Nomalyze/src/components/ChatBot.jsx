import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import styles from '../styles/ChatBot.module.css';
import aiAvatar from '../assets/ChatBot/ai-avatar.png';

const ChatBot = () => {
    // Debug: Log environment variables (remove in production)
    console.log('Environment check:', {
        hasApiKey: !!import.meta.env.VITE_GEMINI_API_KEY,
        apiKeyLength: import.meta.env.VITE_GEMINI_API_KEY?.length || 0,
        allEnvVars: Object.keys(import.meta.env)
    });

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
        id: 1,
        text: "Hello! I'm your nutrition assistant. I can help you with meal planning, nutrition advice, and answer questions about healthy eating. How can I help you today?",
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [hasNewMessage, setHasNewMessage] = useState(false);
    const messagesEndRef = useRef(null);

    // Initialize Gemini AI with error checking
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (!apiKey) {
        console.error('VITE_GEMINI_API_KEY is not set in environment variables');
    }
    
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    
    // Try to use gemini-1.5-flash, but fallback to gemini-pro if needed
    const getPrimaryModel = () => {
        try {
        return genAI ? genAI.getGenerativeModel({ model: "gemini-1.5-flash" }) : null;
        } catch (error) {
        console.warn('Failed to initialize gemini-1.5-flash, trying fallback model');
        return genAI ? genAI.getGenerativeModel({ model: "gemini-pro" }) : null;
        }
    };
    
    const getFallbackModel = () => {
        try {
        return genAI ? genAI.getGenerativeModel({ model: "gemini-pro" }) : null;
        } catch (error) {
        console.error('Failed to initialize fallback model');
        return null;
        }
    };
    
    const model = getPrimaryModel();
    const fallbackModel = getFallbackModel();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (!isOpen && hasNewMessage) {
        setHasNewMessage(false);
        }
    }, [isOpen]);

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        // Check if API is properly configured
        if (!apiKey) {
        const errorMessage = {
            id: Date.now() + 1,
            text: "API key is not configured. Please check your .env file and make sure VITE_GEMINI_API_KEY is set.",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isError: true
        };
        setMessages(prev => [...prev, errorMessage]);
        return;
        }

        if (!model) {
        const errorMessage = {
            id: Date.now() + 1,
            text: "AI model is not initialized. Please check your API configuration.",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isError: true
        };
        setMessages(prev => [...prev, errorMessage]);
        return;
        }

        const userMessage = {
        id: Date.now(),
        text: inputMessage,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMessage]);
        const currentInput = inputMessage; // Store the input before clearing it
        setInputMessage('');
        setIsLoading(true);

        // Retry logic for API calls
        const maxRetries = 3;
        let attempt = 0;
        let currentModel = model;

        while (attempt < maxRetries) {
        try {
            // Create a nutrition-focused prompt
            const nutritionPrompt = `You are a helpful nutrition and meal planning assistant for the Nomalyze app. 
            The user asked: "${currentInput}"
            
            Please provide helpful, accurate, and concise advice about nutrition, meal planning, healthy eating, or food-related topics. 
            If the question is not related to nutrition or food, politely redirect the conversation back to nutrition topics.
            Keep your response under 150 words and be friendly and encouraging.`;

            const modelName = currentModel === fallbackModel ? "gemini-pro (fallback)" : "gemini-1.5-flash";
            console.log(`Sending request to Gemini API using ${modelName} (attempt ${attempt + 1}/${maxRetries})...`);
            
            const result = await currentModel.generateContent(nutritionPrompt);
            
            if (!result || !result.response) {
            throw new Error('No response received from API');
            }
            
            const response = await result.response;
            const botResponse = response.text();

            if (!botResponse || botResponse.trim() === '') {
            throw new Error('Empty response received from API');
            }

            const botMessage = {
            id: Date.now() + 1,
            text: botResponse,
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, botMessage]);
            
            if (!isOpen) {
            setHasNewMessage(true);
            }
            
            // Success - break out of retry loop
            break;

        } catch (error) {
            console.error(`Error calling Gemini API (attempt ${attempt + 1}):`, error);
            attempt++;
            
            // Try fallback model on first failure if using primary model
            if (attempt === 1 && currentModel === model && fallbackModel && error.message?.includes('503')) {
            console.log('Switching to fallback model due to overload...');
            currentModel = fallbackModel;
            attempt--; // Don't count this as a retry attempt since we're switching models
            continue;
            }
            
            // If this is the last attempt, show error message
            if (attempt >= maxRetries) {
            let errorText = "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.";
            
            // Provide more specific error messages based on the error type
            if (error.message?.includes('503') || error.message?.includes('overloaded')) {
                errorText = "The AI service is currently overloaded. Please try again in a few moments.";
            } else if (error.message?.includes('API_KEY_INVALID')) {
                errorText = "Invalid API key. Please check your Gemini API key configuration.";
            } else if (error.message?.includes('PERMISSION_DENIED')) {
                errorText = "Permission denied. Please check your API key permissions.";
            } else if (error.message?.includes('QUOTA_EXCEEDED')) {
                errorText = "API quota exceeded. Please try again later.";
            } else if (error.message?.includes('NETWORK')) {
                errorText = "Network error. Please check your internet connection.";
            } else if (error.message) {
                errorText = `Error: ${error.message}`;
            }
            
            const errorMessage = {
                id: Date.now() + 1,
                text: errorText,
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
            } else {
            // Wait before retrying (exponential backoff)
            const delay = Math.pow(2, attempt) * 1000; // 2s, 4s, 8s
            console.log(`Retrying in ${delay/1000} seconds...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
        }
        
        setIsLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
        }
    };

    const clearChat = () => {
        setMessages([
        {
            id: 1,
            text: "Hello! I'm your nutrition assistant. I can help you with meal planning, nutrition advice, and answer questions about healthy eating. How can I help you today?",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        ]);
    };

    const toggleChat = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
        setHasNewMessage(false);
        }
    };

    return (
        <div className={styles.chatbotContainer}>
        {/* Chat Toggle Button */}
        <button 
            className={`${styles.chatToggle} ${isOpen ? styles.active : ''}`}
            onClick={toggleChat}
            aria-label="Toggle chat"
        >
            {hasNewMessage && !isOpen && <div className={styles.notificationDot}></div>}
            {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
            ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
            )}
        </button>

        {/* Chat Window */}
        {isOpen && (
            <div className={styles.chatWindow}>
            {/* Chat Header */}
            <div className={styles.chatHeader}>
                <div className={styles.chatTitle}>
                <img 
                    src={aiAvatar} 
                    alt="AI Assistant" 
                    style={{ 
                    width: '20%', 
                    height: '20%',
                    }}
                />
                <div>
                    <h3>The Nomalyze</h3>
                    <div className={styles.status}>Online</div>
                </div>
                </div>
                <div className={styles.headerActions}>
                <button 
                    className={styles.clearButton}
                    onClick={clearChat}
                    aria-label="Clear chat"
                    title="Clear chat"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                </button>
                <button 
                    className={styles.closeButton}
                    onClick={toggleChat}
                    aria-label="Close chat"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                    </svg>
                </button>
                </div>
            </div>

            {/* Messages Container */}
            <div className={styles.messagesContainer}>
                {messages.map((message) => (
                <div 
                    key={message.id} 
                    className={`${styles.message} ${message.sender === 'user' ? styles.userMessage : styles.botMessage}`}
                >
                    <div className={`${styles.messageContent} ${message.isError ? styles.errorMessage : ''}`}>
                    <p>{message.text}</p>
                    <span className={styles.timestamp}>{message.timestamp}</span>
                    </div>
                </div>
                ))}
                
                {isLoading && (
                <div className={`${styles.message} ${styles.botMessage}`}>
                    <div className={styles.messageContent}>
                    <div className={styles.typingIndicator}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    </div>
                </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Container */}
            <div className={styles.inputContainer}>
                <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className={styles.messageInput}
                disabled={isLoading}
                />
                <button 
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className={styles.sendButton}
                aria-label="Send message"
                >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
                </button>
            </div>
            </div>
        )}
        </div>
    );
};

export default ChatBot;
