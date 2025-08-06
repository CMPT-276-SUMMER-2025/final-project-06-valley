import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import '@testing-library/jest-dom';

// Mock scrollIntoView which isn't available in Jest
Element.prototype.scrollIntoView = jest.fn();

// Mock the API utility at the top level
jest.mock('../../src/utils/api');

// Mock Google Generative AI at the top level
jest.mock('@google/generative-ai', () => ({
    GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
        getGenerativeModel: () => ({
            generateContent: () => {
                throw new Error('AI error');
            }
        })
    }))
}));

// Import ChatBot after mocking
import ChatBot from '../../src/components/ChatBot';
import { getApiKey } from '../../src/utils/api';

describe('ChatBot API Error Tests', () => {
    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
    });

    test('shows API not configured message', async () => {
        // Mock getApiKey to return null for this test
        getApiKey.mockReturnValue(null);
        
        render(<ChatBot />);
        
        fireEvent.click(screen.getByRole("button", { name: /toggle chat/i }));
        
        const input = screen.getByPlaceholderText("Type your message...");
        fireEvent.change(input, { target: { value: "Hello" } });
        fireEvent.keyDown(input, { key: "Enter" });
        
        await waitFor(() => {
            expect(screen.getByText(/API is not configured/i)).toBeInTheDocument();
        });
    });

    test('shows connection error message', async () => {
        // Mock getApiKey to return invalid key for this test
        getApiKey.mockReturnValue('invalid-api-key');
        
        render(<ChatBot />);
        
        fireEvent.click(screen.getByRole("button", { name: /toggle chat/i }));
        
        const input = screen.getByPlaceholderText("Type your message...");
        fireEvent.change(input, { target: { value: "Hello" } });
        fireEvent.keyDown(input, { key: "Enter" });
        
        await waitFor(() => {
            expect(screen.getByText(/trouble connecting/i)).toBeInTheDocument();
        });
    });
});