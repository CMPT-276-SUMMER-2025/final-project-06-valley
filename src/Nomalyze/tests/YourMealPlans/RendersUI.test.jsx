jest.mock("../../src/components/MealGenerator", () => () => <div data-testid="mock-meal-generator" />);

import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import YourMealPlans from "../../src/pages/YourMealPlans";
import { BrowserRouter } from "react-router-dom";


beforeEach(() => 
{
    localStorage.clear();
});

test("Test UI for when there are no meal plans", () => 
{
    render(
        <BrowserRouter>
            <YourMealPlans />
        </BrowserRouter>
    );

    expect(screen.queryByText(/Nothing here so far! Create a new meal plan/i)).toBeInTheDocument();
});
