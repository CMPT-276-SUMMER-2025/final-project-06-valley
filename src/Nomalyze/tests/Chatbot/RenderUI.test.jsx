import { render, screen } from "@testing-library/react";
import ChatBot from "../../src/components/ChatBot";
import React from "react";

test("renders chat toggle button", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  expect(toggleButton).toBeInTheDocument();
});

test("renders chat window when opened", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  toggleButton.click();
  
  expect(screen.getByText("The Nomalyzer")).toBeInTheDocument();
  expect(screen.getByText("Online")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Type your message...")).toBeInTheDocument();
});

test("shows initial welcome message", () => {
  render(<ChatBot />);
  
  const toggleButton = screen.getByRole("button", { name: /toggle chat/i });
  toggleButton.click();
  
  expect(screen.getByText(/Hello! I'm your nutrition assistant/)).toBeInTheDocument();
}); 