import React from "react";
import "@testing-library/jest-dom"
import { render, screen, fireEvent } from "@testing-library/react";
import AddFoodForm from "../src/components/AddFoodForm";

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

jest.mock("../src/components/Button", () => (props) => (
  <button onClick={props.onClick}>{props.text}</button>
));

describe("AddFoodForm", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders correctly with food name", () => {
    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" />);
    expect(screen.getByText("Test Food")).toBeInTheDocument();
  });

  it("shows alert if amount is invalid", () => {
    window.alert = jest.fn();
    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" />);
    fireEvent.click(screen.getByText("Add to Meal"));
    expect(window.alert).toHaveBeenCalledWith("Enter a value over 0");
  });

  it("adds food to localStorage on valid input", () => {
    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" />);
    const input = screen.getByPlaceholderText("Enter amount in grams");
    fireEvent.change(input, { target: { value: "50" } });

    fireEvent.click(screen.getByText("Add to Meal"));

    const stored = JSON.parse(localStorage.getItem("MealPlans"));
    expect(stored["Plan1"].items[0].product_name).toBe("Test Food");
    expect(stored["Plan1"].items[0].amount).toBe("50g");
  });

  it("calls onAdded callback with new food", () => {
    const onAddedMock = jest.fn();
    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" onAdded={onAddedMock} />);
    const input = screen.getByPlaceholderText("Enter amount in grams");
    fireEvent.change(input, { target: { value: "30" } });

    fireEvent.click(screen.getByText("Add to Meal"));

    expect(onAddedMock).toHaveBeenCalled();
    expect(onAddedMock.mock.calls[0][0]).toMatchObject({ product_name: "Test Food", amount: "30g" });
  });
});
