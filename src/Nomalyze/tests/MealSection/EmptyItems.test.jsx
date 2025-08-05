import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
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

test("handles empty items gracefully", () => {
  render(
    <MealSection 
      type="Breakfast" 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show header and toggle, but no food list
  expect(screen.getByText("Breakfast")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "+" })).toBeInTheDocument();
  expect(screen.getByText("▲")).toBeInTheDocument();
  
  // Should not show food list when no items
  expect(screen.queryByTestId("food-list")).not.toBeInTheDocument();
});