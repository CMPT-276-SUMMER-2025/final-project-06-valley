import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

test("shows notification dot when new message arrives while chat is closed", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Open chat and send a message
  fireEvent.click(toggleButton);
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Close chat
  fireEvent.click(toggleButton);
  
  // Wait for potential notification dot to appear
  await waitFor(() => {
    const notificationDot = document.querySelector('[class*="notificationDot"]');
    expect(notificationDot).toBeInTheDocument();
  });
});

test("removes notification dot when chat is opened", async () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Open chat and send a message
  fireEvent.click(toggleButton);
  const input = screen.getByPlaceholderText("Type your message...");
  fireEvent.change(input, { target: { value: "Test message" } });
  fireEvent.keyDown(input, { key: "Enter" });
  
  // Close chat
  fireEvent.click(toggleButton);
  
  // Reopen chat
  fireEvent.click(toggleButton);
  
  // Notification dot should be removed
  const notificationDot = document.querySelector('[class*="notificationDot"]');
  expect(notificationDot).not.toBeInTheDocument();
}); 