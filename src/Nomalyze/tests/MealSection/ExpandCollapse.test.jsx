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

test("toggles main section expansion", () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": {
          items: [
            { product_name: "Apple", amount: "1 medium" }
          ]
        }
      }
    }
  };
  localStorage.setItem("MealPlans", JSON.stringify(mockData));

  render(
    <MealSection 
      type="Breakfast" 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Initially expanded (shows ▲ and food item)
  expect(screen.getByText("▲")).toBeInTheDocument();
  expect(screen.getByText("Apple")).toBeInTheDocument();

  // Click toggle to collapse
  fireEvent.click(screen.getByText("▲"));

  // Should be collapsed (shows ▼ and no food items)
  expect(screen.getByText("▼")).toBeInTheDocument();
  expect(screen.queryByText("Apple")).not.toBeInTheDocument();

  // Click toggle to expand again
  fireEvent.click(screen.getByText("▼"));

  // Should be expanded again
  expect(screen.getByText("▲")).toBeInTheDocument();
  expect(screen.getByText("Apple")).toBeInTheDocument();
});