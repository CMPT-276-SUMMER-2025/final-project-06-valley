import { render, screen, fireEvent } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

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