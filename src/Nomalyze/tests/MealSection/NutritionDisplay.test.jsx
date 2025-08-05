import "@testing-library/jest-dom";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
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

afterEach(() => {
  // Clean up event listeners
  const events = ['storage', 'mealPlanUpdated'];
  events.forEach(event => {
    window.removeEventListener(event, jest.fn());
  });
});

test("listens for storage and mealPlanUpdated events", async () => {
  const initialData = {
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
  localStorage.setItem("MealPlans", JSON.stringify(initialData));

  render(
    <MealSection 
      type="Breakfast" 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show initial item
  expect(screen.getByText("Apple")).toBeInTheDocument();

  // Update localStorage and dispatch mealPlanUpdated event
  const updatedData = {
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
  localStorage.setItem("MealPlans", JSON.stringify(updatedData));
  
  // Dispatch the custom event
  const event = new CustomEvent('mealPlanUpdated');
  window.dispatchEvent(event);

  // Should show updated items
  await waitFor(() => {
    expect(screen.getByText("Apple")).toBeInTheDocument();
    expect(screen.getByText("Banana")).toBeInTheDocument();
  });
});