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

test("removes items and updates localStorage", () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": {
          items: [
            { product_name: "Apple", amount: "1 medium" },
            { product_name: "Banana", amount: "100g" }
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

  // Should show both items initially
  expect(screen.getByText("Apple")).toBeInTheDocument();
  expect(screen.getByText("Banana")).toBeInTheDocument();

  // Remove the first item (Apple)
  const removeButtons = screen.getAllByTitle("Remove item");
  fireEvent.click(removeButtons[0]);

  // Apple should be removed, Banana should remain
  expect(screen.queryByText("Apple")).not.toBeInTheDocument();
  expect(screen.getByText("Banana")).toBeInTheDocument();

  // Check localStorage was updated
  const updatedData = JSON.parse(localStorage.getItem("MealPlans"));
  expect(updatedData.TestPlan.Monday.Breakfast.items).toHaveLength(1);
  expect(updatedData.TestPlan.Monday.Breakfast.items[0].product_name).toBe("Banana");
});