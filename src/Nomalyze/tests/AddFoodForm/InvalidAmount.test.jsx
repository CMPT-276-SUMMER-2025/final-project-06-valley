import React from "react";
import "@testing-library/jest-dom"
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodForm from "../../src/components/AddFoodForm";

const mockFoodItem = {
  product_name: "Test Food",
  nutriments: {
    energy_kcal: 100,
    fat: 10,
    protein: 5,
    sodium: 2,
    sugar: 3,
    carbohydrates: 20,
  },
};

export async function InvalidAmount () {
  fireEvent.click(screen.getByText("Add to Meal"));
  expect(await screen.findByText("**Please enter a value over 0!**")).toBeInTheDocument();
}

test("shows alert if amount is invalid", async () => {
    const onClose = jest.fn()
    const onAdded = jest.fn()

    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" day="Sunday" mealType="Dinner" onAdded={onAdded} onClose={onClose} />);
    InvalidAmount();
});
