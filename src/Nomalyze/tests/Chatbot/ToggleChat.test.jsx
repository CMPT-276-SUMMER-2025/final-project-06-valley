import { render, screen, fireEvent } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

test("opens chat when toggle button is clicked", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  expect(screen.getByText("The Nomalyzer")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Type your message...")).toBeInTheDocument();
});

test("closes chat when close button is clicked", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  fireEvent.click(toggleButton);
  
  const closeButton = screen.getByRole("button", { name: /close chat/i });
  fireEvent.click(closeButton);
  
  expect(screen.queryByText("The Nomalyzer")).not.toBeInTheDocument();
});

test("toggles chat with same button", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  
  // Open chat
  fireEvent.click(toggleButton);
  expect(screen.getByText("The Nomalyzer")).toBeInTheDocument();
  
  // Close chat
  fireEvent.click(toggleButton);
  expect(screen.queryByText("The Nomalyzer")).not.toBeInTheDocument();
}); 