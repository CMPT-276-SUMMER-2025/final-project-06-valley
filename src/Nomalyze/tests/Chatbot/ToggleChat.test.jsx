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

test("opens chat when toggle button is clicked", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByText("The Nomalyzer")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Type your message...")).toBeInTheDocument();
  
  // Check if chat window has "open" class
  const chatWindow = document.querySelector('[class*="chatWindow"]');
  expect(chatWindow).toHaveClass('open');
});

test("closes chat when close button is clicked", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const closeButton = screen.getByRole("button", { name: /close chat/i });
  fireEvent.click(closeButton);
  
  // Wait for closing animation to complete
  await waitFor(() => {
    const chatWindow = document.querySelector('[class*="chatWindow"]');
    expect(chatWindow).toHaveClass('closing');
  });
  
  // Or check that it's in closing state
  const chatWindow = document.querySelector('[class*="chatWindow"]');
  expect(chatWindow).toHaveClass('closing');
});

test("toggles chat with same button", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  const chatWindow = document.querySelector('[class*="chatWindow"]');
  
  // Initially closed
  expect(chatWindow).not.toHaveClass('open');
  
  // Open chat
  fireEvent.click(toggleButton);
  expect(chatWindow).toHaveClass('open');
  
  // Close chat
  fireEvent.click(toggleButton);
  
  // Wait for closing state
  await waitFor(() => {
    expect(chatWindow).toHaveClass('closing');
  });
});