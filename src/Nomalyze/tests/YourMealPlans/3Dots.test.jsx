jest.mock("../../src/components/MealGenerator", () => () => <div data-testid="mock-meal-generator" />);

import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import YourMealPlans from "../../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"


beforeEach(() => {
        localStorage.clear()
})

// "toggles options menu when clicking dots button", 

export function threeDots () {
    const plans = {
    "Plan A": { name: "Plan A", items: [] },
    };
    localStorage.setItem("MealPlans", JSON.stringify(plans));

    render(
    <BrowserRouter>
        <YourMealPlans />
    </BrowserRouter>
    );

    const dotsButton = screen.getByRole("button", { name: /3 dots/i }); // or use alt text for the img
    fireEvent.click(dotsButton);

    expect(screen.getByText("Rename Meal Plan")).toBeInTheDocument();
    expect(screen.getByText("Delete Meal Plan")).toBeInTheDocument();
};