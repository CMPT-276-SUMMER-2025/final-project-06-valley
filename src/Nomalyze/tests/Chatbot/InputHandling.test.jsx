import { render, screen, fireEvent } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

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