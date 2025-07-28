import { render, screen, fireEvent } from "@testing-library/react";
import CreateMealPlan from "../src/components/CreateMealPlanButton";
import React from "react"

beforeEach(() => {
  localStorage.clear();
});

test("does not render when trigger is false", () => {
  const { container } = render(<CreateMealPlan trigger={false} />);
  expect(container.firstChild).toBeNull();
});

test("renders and updates input value", () => {
  render(<CreateMealPlan trigger={true} onClose={() => {}} onDone={() => {}} />);

  const input = screen.getByPlaceholderText(/input meal plan name/i);
  fireEvent.change(input, { target: { value: "My Plan" } });
  expect(input.value).toBe("My Plan");
});

test("saves meal plan to localStorage and calls onDone on submit", () => {
  const onDoneMock = jest.fn();

  render(<CreateMealPlan trigger={true} onClose={() => {}} onDone={onDoneMock} />);

  const input = screen.getByPlaceholderText(/input meal plan name/i);
  const doneButton = screen.getByText(/done/i);

  fireEvent.change(input, { target: { value: "TestPlan" } });
  fireEvent.click(doneButton);

  // Check localStorage updated
  const mealPlans = JSON.parse(localStorage.getItem("MealPlans"));
  expect(mealPlans).toHaveProperty("TestPlan");
  expect(mealPlans["TestPlan"].name).toBe("TestPlan");

  // onDone called with meal plan name
  expect(onDoneMock).toHaveBeenCalledWith("TestPlan");

  // Input cleared after submit
  expect(input.value).toBe("");
});

test("calls onClose when cancel button clicked", () => {
  const onCloseMock = jest.fn();

  render(<CreateMealPlan trigger={true} onClose={onCloseMock} onDone={() => {}} />);

  const cancelButton = screen.getByText(/cancel/i);
  fireEvent.click(cancelButton);

  expect(onCloseMock).toHaveBeenCalled();
});
