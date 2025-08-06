import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

// Mock the environment variable
const originalEnv = process.env;

beforeEach(() => {
  jest.resetModules();
  process.env = { ...originalEnv };
});

afterEach(() => {
  process.env = originalEnv;
});

test("shows error message when API is not configured", async () => {
  // Ensure no API key is set
  delete process.env.VITE_GEMINI_API_KEY;
  
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Hello" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  await waitFor(() => {
    expect(screen.getByText(/API is not configured/)).toBeInTheDocument();
  });
});

test("shows error message for invalid API key", async () => {
  // Set invalid API key
  process.env.VITE_GEMINI_API_KEY = "invalid_key";
  
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Hello" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  await waitFor(() => {
    expect(screen.getByText(/API key is invalid/)).toBeInTheDocument();
  });
}); 