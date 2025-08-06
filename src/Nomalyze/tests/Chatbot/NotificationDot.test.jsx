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

test("shows notification dot when new message arrives while chat is closed", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Start with chat closed, then send a message while closed
  // This simulates receiving a new message while the chat is not visible
  
  // Send a message while chat is closed
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Wait for the bot response and notification dot
  await waitFor(() => {
    // Check if toggle button has notification styling or data attribute
    const hasNotification = toggleButton.classList.contains('hasNewMessage') ||
                           toggleButton.querySelector('[class*="notification"]') ||
                           toggleButton.querySelector('[class*="dot"]');
    expect(hasNotification).toBeTruthy();
  }, { timeout: 3000 });
});

test("removes notification dot when chat is opened", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Send message while chat is closed to trigger notification
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Wait for potential notification
  await waitFor(() => {
    expect(screen.getByText("Test response")).toBeInTheDocument();
  });
  
  // Open chat - this should clear any notification
  fireEvent.click(toggleButton);
  
  // Notification should be removed
  expect(toggleButton.classList.contains('hasNewMessage')).toBeFalsy();
});

test("notification behavior with toggle button state", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Initially no notification
  expect(toggleButton.classList.contains('hasNewMessage')).toBeFalsy();
  
  // Click to open chat
  fireEvent.click(toggleButton);
  expect(toggleButton.classList.contains('active')).toBeTruthy();
});