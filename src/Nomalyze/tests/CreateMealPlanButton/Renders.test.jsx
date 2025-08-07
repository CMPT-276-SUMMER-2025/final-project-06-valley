import { render, screen, fireEvent } from "@testing-library/react";
import CreateMealPlan from "../../src/components/CreateMealPlanButton";
import React from "react"

beforeEach(() => {
  localStorage.clear();
});

export function CreatePlanTest () {
  const input = screen.getByPlaceholderText(/enter meal plan name/i);
  fireEvent.change(input, { target: { value: "My Plan" } });
  expect(input.value).toBe("My Plan");
}


test("renders and updates input value", () => {
  render(<CreateMealPlan trigger={true} onClose={() => {}} onDone={() => {}} />);

  CreatePlanTest();
});