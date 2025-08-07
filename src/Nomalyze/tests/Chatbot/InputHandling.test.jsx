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

test("updates input value when typing", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Hello bot" } });
  
  expect(input.value).toBe("Hello bot");
});

test("sends message when Enter is pressed", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const input = screen.getByPlaceholderText("Type your message...");
  const sendButton = screen.getByRole("button", { name: /send message/i });
  
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Input should be cleared after sending
  expect(input.value).toBe("");
});

test("does not send empty message", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const input = screen.getByPlaceholderText("Type your message...");
  const sendButton = screen.getByRole("button", { name: /send message/i });
  
  // Send button should be disabled for empty input
  expect(sendButton).toBeDisabled();
  
  fireEvent.change(input, { target: { value: "   " } });
  expect(sendButton).toBeDisabled();
});