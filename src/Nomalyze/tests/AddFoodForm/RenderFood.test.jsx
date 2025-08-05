import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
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

jest.mock("../../src/components/Button", () => (props) => (
    <button onClick={props.onClick}>{props.text}</button>
));


test("renders correctly with food name", () => 
{
    onClose = jest.fn();
    onAdded = jest.fn();
    render(<AddFoodForm foodItem={mockFoodItem} mealPlanName="Plan1" day="Sunday" onAdded={onAdded} onClose={onClose} />);
    expect(screen.getByText("Test Food")).toBeInTheDocument();
});