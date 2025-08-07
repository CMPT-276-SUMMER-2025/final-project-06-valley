jest.mock("../../src/components/MealGenerator", () => () => <div data-testid="mock-meal-generator" />);

import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import YourMealPlans from "../../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"


beforeEach(() => {
        localStorage.clear()
})

test ("Clicking 'No' cancels deletion warning", () => {
        const mockData = {
        "KeepMe": { name: "KeepMe", Breakfast: { items: [] } }
        };
        localStorage.setItem("MealPlans", JSON.stringify(mockData));


        render(
        <BrowserRouter>
            <YourMealPlans />
        </BrowserRouter>
        );
        
        const dotsButton = screen.getByRole("button", { name: /3 dots/i });
        fireEvent.click(dotsButton);

        const deleteButton = screen.getByText(/delete meal plan/i);
        fireEvent.click(deleteButton);

        const noButton = screen.getByText("No");
        fireEvent.click(noButton);

        expect(screen.queryByText(/are you sure you want delete/i)).not.toBeInTheDocument();
        expect(screen.getByText("KeepMe")).toBeInTheDocument();
    });