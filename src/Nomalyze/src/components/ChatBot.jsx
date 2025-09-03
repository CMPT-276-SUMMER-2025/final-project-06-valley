import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import styles from '../styles/ChatBot.module.css';
import aiAvatar from '../assets/ChatBot/ai-avatar.png';
import { getApiKey } from "../utils/api";

const ChatBot = ({mealPlan = ""}) => {

    const [isOpen, setIsOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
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
    const [savedScrollPosition, setSavedScrollPosition] = useState(0);
    const messagesEndRef = useRef(null);
    const messagesContainerRef = useRef(null);
    const inputRef = useRef(null);

    // Initialize Gemini AI
    const apiKey = getApiKey();
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    
    // Get the primary model, fallback to gemini-pro if needed
    const getModel = () => {
        if (!genAI) return null;
        try {
            return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        } catch (error) {
            return genAI.getGenerativeModel({ model: "gemini-pro" });
        }
    };
    
    const model = getModel();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Save scroll position when closing the chat
    const saveScrollPosition = () => {
        if (messagesContainerRef.current) {
            setSavedScrollPosition(messagesContainerRef.current.scrollTop);
        }
    };

    // Restore scroll position when opening the chat
    const restoreScrollPosition = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = savedScrollPosition;
        }
    };

    useEffect(() => {
        // Only auto-scroll to bottom for new messages if chat is open
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    useEffect(() => {
        if (!isOpen && hasNewMessage) {
            setHasNewMessage(false);
        }
    }, [isOpen]);

    // Modified useEffect to restore scroll position when chat opens
    useEffect(() => {
        if (isOpen) {
            // Use setTimeout to ensure the DOM has rendered
            setTimeout(() => {
                if (savedScrollPosition > 0) {
                    restoreScrollPosition();
                } else {
                    scrollToBottom();
                }
                // Focus the input field when chat opens
                inputRef.current?.focus();
            }, 100);
        }
    }, [isOpen, savedScrollPosition]);

    // Retrieving the current meal plan information
    const allMealPlansJSON = localStorage.getItem("MealPlans");
    const allMealPlans = allMealPlansJSON ? JSON.parse(allMealPlansJSON) : {};
    const mealData = JSON.stringify(allMealPlans[mealPlan], null, 2)


    console.log("mealPlan:", mealPlan);

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        // Check if API is properly configured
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

        // Refocus the input field after a short delay
        setTimeout(() => {
            inputRef.current?.focus();
        }, 100);

        try {
            // Create a context-aware prompt
            const prompt = `You are a friendly nutrition assistant for the Nomalyze app. 

            Rules:
            - If user asks about nutrition/food/health: provide practical advice (max 100 words)
            - If user asks for feedback on their current meal plan or something similar: 
                - refer to the provided meal plan data and offer specific, constructive input (e.g., balance, variety, or nutritional improvement tips) 
                - if th data is null, respond and tell the user that there are no meals logged and ask about their goals so that you can provide them with some suggestions
                - you can also ask them what their personal goal and what they want to achieve with the meal plan they created to gain more insight
                - max 200 words
            - If user just says hello: respond warmly and briefly (max 20 words)
            - Be friendly and conversational
            - Be concise and specific - no disclaimers, warnings, or limitations
            - Respond in plain text with simple HTML formatting like <strong> or <em> if needed
            - Do NOT use code blocks, backticks, or markdown syntax in your response
            - Just give a direct, natural response

            User message: "${currentInput}"
            Provided meal plan data: "${mealData}"`;

            const result = await model.generateContent(prompt);
            
            if (!result?.response) {
                throw new Error('No response received');
            }
            
            const response = await result.response;
            const botResponse = response.text();

            if (!botResponse?.trim()) {
                throw new Error('Empty response received');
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

        } catch (error) {
            
            let errorText = "Sorry, I'm having trouble connecting. Please try again.";
            
            if (error.message?.includes('API_KEY_INVALID')) {
                errorText = "API key is invalid. Please check your configuration.";
            } else if (error.message?.includes('QUOTA_EXCEEDED')) {
                errorText = "API quota exceeded. Please try again later.";
            }
            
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
        
        // Refocus the input field after response is received
        setTimeout(() => {
            inputRef.current?.focus();
        }, 100);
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
        if (isOpen) {
            // Start closing animation
            setIsClosing(true);
            saveScrollPosition();
            
            // Wait for animation to complete before hiding
            setTimeout(() => {
                setIsOpen(false);
                setIsClosing(false);
            }, 300);
        } else {
            setIsOpen(true);
            setHasNewMessage(false);
        }
    };

    const parseMarkdown = (text) => {
        // Remove code block indicators and clean up the text
        let cleanText = text
            // Remove leading code block indicators (```html, ```javascript, etc.)
            .replace(/^```\w*\s*/g, '')
            // Remove trailing code block indicators
            .replace(/\s*```$/g, '')
            // Remove any remaining backticks at start/end
            .replace(/^`+|`+$/g, '')
            .trim();

        // Convert markdown to proper HTML
        return cleanText
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
            .replace(/`(.*?)`/g, '<code>$1</code>') // Inline code
            .split('\n')
            .map(line => line.trim() ? line : '<br>')
            .join('<br>');
    };

    const renderMessage = (text) => {
        const parsedText = parseMarkdown(text);
        return <div dangerouslySetInnerHTML={{ __html: parsedText }} />;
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
        <div className={`${styles.chatWindow} ${isOpen ? styles.open : ''} ${isClosing ? styles.closing : ''}`}>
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
                    <h3>The Nomalyzer</h3>
                    <div className={styles.status}>Online</div>
                </div>
                </div>
                <div className={styles.headerActions}>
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

            {/* Messages Container */}
            <div className={styles.messagesContainer} ref={messagesContainerRef}>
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
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className={styles.messageInput}
                disabled={isLoading || isClosing}
                />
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