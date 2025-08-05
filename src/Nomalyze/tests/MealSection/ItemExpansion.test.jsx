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

test("toggles individual item expansion and displays nutrition", () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": {
          items: [
            { 
              product_name: "Apple", 
              amount: "1 medium",
              calories: 95,
              carbs: 25,
              protein: 0.5,
              fat: 0.3,
              sugar: 19,
              fiber: 4
            }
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

  // Initially the individual item should be collapsed (no nutrition info visible)
  expect(screen.queryByText("Amount")).not.toBeInTheDocument();
  expect(screen.queryByText("Calories")).not.toBeInTheDocument();

  // Click on food item header to expand
  fireEvent.click(screen.getByText("Apple"));

  // Should now show all nutrition information
  expect(screen.getByText("Amount")).toBeInTheDocument();
  expect(screen.getByText("1 medium")).toBeInTheDocument();
  expect(screen.getByText("Calories")).toBeInTheDocument();
  expect(screen.getByText("95")).toBeInTheDocument();
  expect(screen.getByText("Carbs")).toBeInTheDocument();
  expect(screen.getByText("25g")).toBeInTheDocument();
  expect(screen.getByText("Protein")).toBeInTheDocument();
  expect(screen.getByText("0.5g")).toBeInTheDocument();
  expect(screen.getByText("Fat")).toBeInTheDocument();
  expect(screen.getByText("0.3g")).toBeInTheDocument();
  expect(screen.getByText("Sugar")).toBeInTheDocument();
  expect(screen.getByText("19g")).toBeInTheDocument();
  expect(screen.getByText("Fiber")).toBeInTheDocument();
  expect(screen.getByText("4g")).toBeInTheDocument();

  // Click again to collapse
  fireEvent.click(screen.getByText("Apple"));

  // Nutrition info should be hidden again
  expect(screen.queryByText("Amount")).not.toBeInTheDocument();
  expect(screen.queryByText("Calories")).not.toBeInTheDocument();
});