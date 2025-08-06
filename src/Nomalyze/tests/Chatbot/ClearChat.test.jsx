import { render, screen, fireEvent } from "@testing-library/react";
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
            generateContent: () => Promise.resolve({
                response: {
                    text: () => "Test response"
                }
            })
        })
    }))
}));

// Import ChatBot after mocking
import ChatBot from "../../src/components/ChatBot";
import { getApiKey } from '../../src/utils/api';

beforeEach(() => {
    // Mock API key as valid for these tests
    getApiKey.mockReturnValue('test-api-key');
});

test("clears chat when clear button is clicked", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  // Add a user message first
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Clear the chat
  const clearButton = screen.getByRole("button", { name: /clear chat/i });
  fireEvent.click(clearButton);
  
  // Should only show the initial welcome message
  expect(screen.getByText(/Hello! I'm your nutrition assistant/)).toBeInTheDocument();
  expect(screen.queryByText("Test message")).not.toBeInTheDocument();
});

test("clear button is accessible", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const clearButton = screen.getByRole("button", { name: /clear chat/i });
  expect(clearButton).toBeInTheDocument();
  expect(clearButton).toHaveAttribute("title", "Clear chat");
});