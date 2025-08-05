jest.mock("../../src/components/MealGenerator", () => () => <div data-testid="mock-meal-generator" />);

import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import YourMealPlans from "../../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"


beforeEach(() => {
        localStorage.clear()
})

test ("Delete logic removes from localStorage and UI", () => {
        const mockData = {
        "DeleteMe": { name: "DeleteMe", Breakfast: { items: [] } }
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

        const yesButton = screen.getByText("Yes");
        fireEvent.click(yesButton);

        expect(localStorage.getItem("MealPlans")).not.toContain("DeleteMe");
        expect(screen.queryByText("DeleteMe")).not.toBeInTheDocument();
    });