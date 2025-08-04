import "@testing-library/jest-dom"
import React from "react"
import { render, screen } from "@testing-library/react"
import YourMealPlans from "../../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"
import { showPlansUI } from "./ShowsPlans.test"
import { MealGeneratorTest } from "../MealGenerator/ShowMealGenerator.test"
import { CreatePlanTest } from "../CreateMealPlanButton/Renders.test"

beforeEach(() => {
    localStorage.clear()
});

jest.mock("../../src/utils/api", () => ({
  getApiKey: () => "mock-api-key",
}));

    
    
test ("renders created meal plans and shows the create and generate meal plan buttons", () => {
    const mockPlans = {
        "Plan 1": {
            name: "Plan 1",
            Breakfast: { items: [] },
            Lunch: { items: [] },
            Dinner: { items: [] },
            Snack: { items: [] }
        },
        "Plan 2": {
            name: "Plan 2",
            Breakfast: { items: [] },
            Lunch: { items: [] },
            Dinner: { items: [] },
            Snack: { items: [] }
        },
    };

    localStorage.setItem("MealPlans", JSON.stringify(mockPlans));

    render(
        <BrowserRouter>
            <YourMealPlans />
        </BrowserRouter>
    );

    showPlansUI();
    MealGeneratorTest();
    CreatePlanTest();

})
   