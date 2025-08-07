import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodForm from "../../src/components/AddFoodForm";

// Mock localStorage before import
beforeEach(() => {
  localStorage.clear();
});

// Mock Button component
jest.mock("../../src/components/Button", () => (props) => (
  <button onClick={props.onClick}>{props.text}</button>
));

// Mock food item
const mockFoodItem = {
  product_name: "Test Food",
  nutriments: {
    "energy-kcal": 100,
    fat_100g: 10,
    proteins_100g: 5,
    sodium_100g: 2,
    sugars_100g: 3,
    carbohydrates_100g: 20,
  },
};

export async function handleAddLS() {

  // Fill in the input
  const input = screen.getByPlaceholderText("Enter amount in grams")
  fireEvent.change(input, {target: {value: "50"}})
  fireEvent.blur(input);


  // Submit the form
  fireEvent.click(screen.getByText("Add to Meal"));

  await waitFor(() => {
    
  // Validate localStorage
    const stored = JSON.parse(localStorage.getItem("MealPlans"));
    expect(stored).toBeTruthy();

    const addedItem = stored["Plan1"]["Sunday"]["Dinner"].items[0];
    expect(addedItem.product_name).toBe("Test Food");
    expect(addedItem.amount).toBe("50g");
    expect(addedItem.calories).toBe(50); 
    expect(addedItem.protein).toBe(2.5);
    expect(addedItem.sodium).toBe(1);
    expect(addedItem.sugar).toBe(1.5);
    expect(addedItem.carbs).toBe(10);
    expect(addedItem.fat).toBe(5);
    });
    
  }

test ("adds food to localStorage correctly on valid input", async () => {
  const onClose = jest.fn();
  const onAdded = jest.fn();

  render(  
    <AddFoodForm
    foodItem={mockFoodItem}
    mealPlanName="Plan1"
    day="Sunday"
    mealType="Dinner"
    onAdded={onAdded}
    onClose={onClose}
  />)

  handleAddLS();
})