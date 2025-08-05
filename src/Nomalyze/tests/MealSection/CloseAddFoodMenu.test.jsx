import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MealSection from "../../src/components/MealSection";

// Mock AddFoodMenu component
jest.mock("../../src/components/AddFoodMenu", () => ({ isOpen, mealPlanName, day, mealType, onClose }) => 
  isOpen ? (
    <div data-testid="add-food-menu">
      AddFoodMenu - {mealPlanName} - {day} - {mealType}
      <button onClick={onClose}>Close</button>
    </div>
  ) : null
);

// Mock CSS modules
jest.mock("../../src/styles/MealSection.module.css", () => ({
  mealSection: "mealSection",
  mealHeader: "mealHeader",
  mealTitle: "mealTitle",
  addButton: "addButton",
  foodList: "foodList",
  foodItem: "foodItem",
  foodHeader: "foodHeader",
  foodInfo: "foodInfo",
  foodName: "foodName",
  foodAmount: "foodAmount",
  foodHeaderRight: "foodHeaderRight",
  removeButton: "removeButton",
  dropdownArrow: "dropdownArrow",
  nutritionSection: "nutritionSection",
  amountRow: "amountRow",
  amountLabel: "amountLabel",
  amountValue: "amountValue",
  nutritionGrid: "nutritionGrid",
  nutritionItem: "nutritionItem",
  nutritionValue: "nutritionValue",
  nutritionLabel: "nutritionLabel",
  dropdownToggle: "dropdownToggle"
}));

beforeEach(() => {
  localStorage.clear();
});

test("opens and closes AddFoodMenu", () => {
  render(
    <MealSection 
      type="Breakfast" 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Initially AddFoodMenu should not be visible
  expect(screen.queryByTestId("add-food-menu")).not.toBeInTheDocument();

  // Click the add button to open
  fireEvent.click(screen.getByRole("button", { name: "+" }));

  // AddFoodMenu should now be visible with correct props
  expect(screen.getByTestId("add-food-menu")).toBeInTheDocument();
  expect(screen.getByText("AddFoodMenu - TestPlan - Monday - Breakfast")).toBeInTheDocument();

  // Click close button to close
  fireEvent.click(screen.getByText("Close"));
  expect(screen.queryByTestId("add-food-menu")).not.toBeInTheDocument();
});