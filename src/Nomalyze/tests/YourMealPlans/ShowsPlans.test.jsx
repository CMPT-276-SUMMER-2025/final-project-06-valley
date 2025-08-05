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


test ("Test UI for when there are meal plans", () => 
{
    const mockPlans = {
        "Plan 1" : {
            name: "Plan 1",
            Breakfast: {
                items: [],
            },
            Lunch: {
                items: [],
            },
            Dinner: {
                items: [],
            },
            Snack: {
                items: [],
            }
        },
                    
        "Plan 2" : 
            { name: "Plan 2",
                Breakfast: {
                    items: [],
                },
                Lunch: {
                    items: [],
                },
                Dinner: {
                    items: [],
                },
                Snack: {
                    items: [],
                },
            },
    };

    localStorage.setItem("MealPlans", JSON.stringify(mockPlans));

    render(
        <BrowserRouter>
            <YourMealPlans />
        </BrowserRouter>
    );

    expect(screen.getByText("Plan 1")).toBeInTheDocument();
    expect(screen.getByText("Plan 2")).toBeInTheDocument();
});