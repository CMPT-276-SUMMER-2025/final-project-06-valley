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

test("renders chat toggle button", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  expect(toggleButton).toBeInTheDocument();
});

test("renders chat window when opened", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByText("The Nomalyzer")).toBeInTheDocument();
  expect(screen.getByText("Online")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Type your message...")).toBeInTheDocument();
});

test("shows initial welcome message", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByText(/Hello! I'm your nutrition assistant/)).toBeInTheDocument();
});

test("renders clear and close buttons in chat header", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByRole("button", { name: /clear chat/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /close chat/i })).toBeInTheDocument();
});

test("renders send button", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
});