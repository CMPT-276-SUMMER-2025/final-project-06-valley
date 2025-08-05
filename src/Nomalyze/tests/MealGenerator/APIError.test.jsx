import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import MealGenerator from "../../src/components/MealGenerator";
import React from "react";

jest.mock("@google/generative-ai", () => 
{
    return {
        GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
            getGenerativeModel: () => ({
                generateContent: () => 
                {
                    throw new Error("AI error");
                }
            })
        }))
    };
});

jest.mock("../../src/utils/api", () => ({
    getApiKey: () => "fake-api-key-for-tests",
}));


test("handles AI generation failure", async () => 
{
    render(<MealGenerator />);
    fireEvent.click(screen.getByText(/Generate a Meal Plan/i));
    fireEvent.change(screen.getByPlaceholderText(/Enter meal plan name/i), {
        target: { value: "TestPlan" }
    });
    fireEvent.change(screen.getByPlaceholderText(/Begin your journey right here, right now/i), {
        target: { value: "Test user input" }
    });
    window.alert = jest.fn();

    const generateButton = screen.getByRole("button", { name: /^Generate$/i });
    fireEvent.click(generateButton);

    await waitFor(() => 
    {
        expect(window.alert).toHaveBeenCalledWith(
            "Unable to generate a meal plan, please try again"
        );
    });
});
