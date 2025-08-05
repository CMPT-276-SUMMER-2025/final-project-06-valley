jest.mock("../../src/components/MealGenerator", () => () => <div data-testid="mock-meal-generator" />);

import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import YourMealPlans from "../../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"


beforeEach(() => {
        localStorage.clear()
})


test ("Rename logic updates localStorage and UI", () => {
        const mockData = {
        "Old Plan": { name: "Old Plan", Breakfast: { items: [] } }
        };
        localStorage.setItem("MealPlans", JSON.stringify(mockData));

        render(
        <BrowserRouter>
            <YourMealPlans />
        </BrowserRouter>
        );
        const dotsButton = screen.getByRole("button", { name: /3 dots/i });
        fireEvent.click(dotsButton);

        const renameButton = screen.getByText(/rename meal plan/i);
        fireEvent.click(renameButton);

        const input = screen.getByPlaceholderText(/enter a new name/i);
        fireEvent.change(input, { target: { value: "New Plan " } });

        const confirmButton = screen.getByText("Rename");
        fireEvent.click(confirmButton);

        expect(localStorage.getItem("MealPlans")).toContain("New Plan");
        expect(screen.getByText("New Plan")).toBeInTheDocument();
        expect(screen.queryByText("Old Plan")).not.toBeInTheDocument();
    });