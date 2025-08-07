import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import styles from '../styles/ChatBot.module.css';
import aiAvatar from '../assets/ChatBot/ai-avatar.png';
import { getApiKey } from "../utils/api";

/**
 * ChatBot Component
 * 
 * A comprehensive chatbot interface using Google's Gemini AI for nutrition assistance.
 * Features include message history, typing indicators, scroll management, and error handling.
 * Supports chat clearing, auto-scrolling, and maintains conversation state across open/close cycles.
 * 
 * @returns {JSX.Element} The ChatBot component with floating toggle and chat window
 */
const ChatBot = () => {

    // State management for chat visibility and animations
    const [isOpen, setIsOpen] = useState(false);              // Controls chat window visibility
    const [isClosing, setIsClosing] = useState(false);        // Manages closing animation state
    
    /**
     * Message history state
     * Each message object contains: id, text, sender ('user'|'bot'), timestamp, isError (optional)
     */
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! I'm your nutrition assistant. I can help you with meal planning, nutrition advice, and answer questions about healthy eating. How can I help you today?",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    
    // Input and UI state management
    const [inputMessage, setInputMessage] = useState('');      // Current message being typed
    const [isLoading, setIsLoading] = useState(false);         // Loading state for API calls
    const [hasNewMessage, setHasNewMessage] = useState(false); // Notification indicator state
    const [savedScrollPosition, setSavedScrollPosition] = useState(0); // Preserves scroll when closing
    
    // References for DOM manipulation
    const messagesEndRef = useRef(null);           // Reference to auto-scroll to latest message
    const messagesContainerRef = useRef(null);     // Reference for scroll position management

    // Initialize Google Gemini AI with API key
    const apiKey = getApiKey();
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    
    /**
     * Gets the appropriate Gemini model with fallback support
     * Attempts to use gemini-2.0-flash, falls back to gemini-pro if unavailable
     * 
     * @returns {Object|null} The Gemini model instance or null if no API key
     */
    const getModel = () => {
        if (!genAI) return null;
        try {
            return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        } catch (error) {
            // Fallback to older model if latest is not available
            return genAI.getGenerativeModel({ model: "gemini-pro" });
        }
    };
    
    const model = getModel();

    /**
     * Smoothly scrolls to the bottom of the messages container
     * Used to show the latest message when new messages are added
     */
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    /**
     * Saves current scroll position for restoration after chat reopening
     * Preserves user's position in conversation history
     */
    const saveScrollPosition = () => {
        if (messagesContainerRef.current) {
            setSavedScrollPosition(messagesContainerRef.current.scrollTop);
        }
    };

    /**
     * Restores previously saved scroll position
     * Maintains conversation context when reopening chat
     */
    const restoreScrollPosition = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = savedScrollPosition;
        }
    };

    /**
     * Auto-scroll effect for new messages
     * Only scrolls to bottom if chat is currently open to avoid disruption
     */
    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    /**
     * Reset new message indicator when chat is opened
     * Clears notification dot when user views new messages
     */
    useEffect(() => {
        if (!isOpen && hasNewMessage) {
            setHasNewMessage(false);
        }
    }, [isOpen]);

    /**
     * Scroll position management when chat opens
     * Restores previous position or scrolls to bottom for new conversations
     */
    useEffect(() => {
        if (isOpen) {
            // Delay execution to ensure DOM has rendered
            setTimeout(() => {
                if (savedScrollPosition > 0) {
                    restoreScrollPosition();
                } else {
                    scrollToBottom();
                }
            }, 100);
        }
    }, [isOpen, savedScrollPosition]);

    /**
     * Handles sending messages to the AI and managing the conversation flow
     * Validates input, makes API calls, handles errors, and updates message history
     */
    const handleSendMessage = async () => {
        // Prevent sending empty messages or when already loading
        if (!inputMessage.trim() || isLoading) return;

        // Validate API configuration before proceeding
        if (!apiKey || !model) {
            const errorMessage = {
                id: Date.now() + 1,
                text: "API is not configured. Please check your settings.",
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
            return;
        }

        // Create user message object
        const userMessage = {
            id: Date.now(),
            text: inputMessage,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        // Add user message to conversation and clear input
        setMessages(prev => [...prev, userMessage]);
        const currentInput = inputMessage; // Store input before clearing
        setInputMessage('');
        setIsLoading(true);

        try {
            /**
             * Create context-aware prompt for nutrition assistance
             * Defines AI behavior, response format, and length constraints
             */
            const prompt = `You are a friendly nutrition assistant for the Nomalyze app. 

            Rules:
            - If user asks about nutrition/food/health: provide practical advice (max 100 words)
            - If user just says hello: respond warmly and briefly (max 20 words)
            - Be friendly and conversational
            - Be concise and specific - no disclaimers, warnings, or limitations
            - Instead of using markdown, use HTML elements to format the response

            User message: "${currentInput}"`;

            // Make API call to Gemini
            const result = await model.generateContent(prompt);
            
            if (!result?.response) {
                throw new Error('No response received');
            }
            
            const response = await result.response;
            const botResponse = response.text();

            if (!botResponse?.trim()) {
                throw new Error('Empty response received');
            }

            // Create bot response message
            const botMessage = {
                id: Date.now() + 1,
                text: botResponse,
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMessages(prev => [...prev, botMessage]);
            
            // Set notification indicator if chat is closed
            if (!isOpen) {
                setHasNewMessage(true);
            }

        } catch (error) {
            
            // Handle different types of API errors with specific messages
            let errorText = "Sorry, I'm having trouble connecting. Please try again.";
            
            if (error.message?.includes('API_KEY_INVALID')) {
                errorText = "API key is invalid. Please check your configuration.";
            } else if (error.message?.includes('QUOTA_EXCEEDED')) {
                errorText = "API quota exceeded. Please try again later.";
            }
            
            // Create error message object
            const errorMessage = {
                id: Date.now() + 1,
                text: errorText,
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
        }
        
        setIsLoading(false);
    };

    /**
     * Handles Enter key press for message sending
     * Supports Enter to send, Shift+Enter for new lines
     * 
     * @param {KeyboardEvent} e - The keyboard event
     */
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    /**
     * Resets the chat conversation to initial state
     * Clears all messages except the welcome message
     */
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

    /**
     * Toggles chat visibility with smooth animations
     * Manages opening/closing states and scroll position preservation
     */
    const toggleChat = () => {
        if (isOpen) {
            // Start closing animation sequence
            setIsClosing(true);
            saveScrollPosition();
            
            // Complete close after animation duration
            setTimeout(() => {
                setIsOpen(false);
                setIsClosing(false);
            }, 300);
        } else {
            setIsOpen(true);
            setHasNewMessage(false);
        }
    };

    /**
     * Parses markdown-like syntax to HTML for message display
     * Converts **bold**, *italic*, and `code` syntax to HTML elements
     * 
     * @param {string} text - The text to parse
     * @returns {string} HTML-formatted text
     */
    const parseMarkdown = (text) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold syntax
            .replace(/\*(.*?)\*/g, '<em>$1</em>')             // Italic syntax
            .replace(/`(.*?)`/g, '<code>$1</code>')           // Inline code syntax
            .split('\n').map((line, index) => 
                line.trim() ? `<span key="${index}">${line}</span>` : '<br />'
            ).join('');
    };

    /**
     * Renders formatted message content with HTML support
     * Safely renders parsed markdown as HTML
     * 
     * @param {string} text - The message text to render
     * @returns {JSX.Element} The formatted message content
     */
    const renderMessage = (text) => {
        const parsedText = parseMarkdown(text);
        return <div dangerouslySetInnerHTML={{ __html: parsedText }} />;
    };

    return (
        <div className={styles.chatbotContainer}>
            {/* Floating chat toggle button with notification indicator */}
            <button 
                className={`${styles.chatToggle} ${isOpen ? styles.active : ''}`}
                onClick={toggleChat}
                aria-label="Toggle chat"
            >
                {/* New message notification dot */}
                {hasNewMessage && !isOpen && <div className={styles.notificationDot}></div>}
                
                {/* Toggle between close and chat icons */}
                {isOpen ? (
                    // Close icon when chat is open
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                    </svg>
                ) : (
                    // Chat icon when chat is closed
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                    </svg>
                )}
            </button>

            {/* Main chat window with animation classes */}
            <div className={`${styles.chatWindow} ${isOpen ? styles.open : ''} ${isClosing ? styles.closing : ''}`}>
                
                {/* Chat header with AI info and controls */}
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
                            <h3>The Nomalyzer</h3>
                            <div className={styles.status}>Online</div>
                        </div>
                    </div>
                    
                    {/* Header action buttons */}
                    <div className={styles.headerActions}>
                        {/* Clear chat history button */}
                        <button 
                            className={styles.clearButton}
                            onClick={clearChat}
                            disabled={isClosing}
                            aria-label="Clear chat"
                            title="Clear chat"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                            </svg>
                        </button>
                        
                        {/* Close chat button */}
                        <button 
                            className={styles.closeButton}
                            onClick={toggleChat}
                            disabled={isClosing}
                            aria-label="Close chat"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Scrollable messages container */}
                <div className={styles.messagesContainer} ref={messagesContainerRef}>
                    {/* Render all messages in conversation history */}
                    {messages.map((message) => (
                        <div 
                            key={message.id} 
                            className={`${styles.message} ${message.sender === 'user' ? styles.userMessage : styles.botMessage}`}
                        >
                            <div className={`${styles.messageContent} ${message.isError ? styles.errorMessage : ''}`}>
                                {renderMessage(message.text)}
                                <span className={styles.timestamp}>{message.timestamp}</span>
                            </div>
                        </div>
                    ))}
                    
                    {/* Loading indicator with animated dots */}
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
                    
                    {/* Invisible element for auto-scrolling */}
                    <div ref={messagesEndRef} />
                </div>

                {/* Message input area */}
                <div className={styles.inputContainer}>
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message..."
                        className={styles.messageInput}
                        disabled={isLoading || isClosing}
                    />
                    
                    {/* Send message button */}
                    <button 
                        onClick={handleSendMessage}
                        disabled={!inputMessage.trim() || isLoading || isClosing}
                        className={styles.sendButton}
                        aria-label="Send message"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatBot;