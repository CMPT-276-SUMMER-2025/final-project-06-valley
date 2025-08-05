import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import MealGenerator from "../../src/components/MealGenerator";
import "@testing-library/jest-dom";

beforeEach(() => 
{
// Setup localStorage with a meal plan keyed by name (object)
    const mockMealPlans = {
        "My Duplicate Plan": {
            name: "My Duplicate Plan",
            Sunday: { Breakfast: { items: [] }, Lunch: { items: [] }, Dinner: { items: [] }, Snack: { items: [] } },
        },
    };
    localStorage.setItem("MealPlans", JSON.stringify(mockMealPlans));
});

afterEach(() => 
{
    localStorage.clear();
});

jest.mock("../../src/utils/api", () => ({
    getApiKey: () => "fake-api-key-for-tests",
}));


test("shows duplicate warning when plan name already exists", async () => 
{
    render(<MealGenerator />);

    fireEvent.click(screen.getByText(/Generate a Meal Plan/i));

    fireEvent.change(screen.getByPlaceholderText(/Enter meal plan name/i), {
        target: { value: "My Duplicate Plan" },
    });

    fireEvent.change(screen.getByPlaceholderText(/Begin your journey right here/i), {
        target: { value: "I want high protein meals" },
    });

    const generateButton = screen.getByRole("button", { name: /^Generate$/i });
    fireEvent.click(generateButton);

    await waitFor(() => 
    {
        expect(screen.getByTestId("duplicate-warning")).toBeInTheDocument();
    });
});

