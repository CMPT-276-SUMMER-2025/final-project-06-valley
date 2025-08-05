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


test ("renders and updates input value", () => 
{
    render(<MealGenerator />);
    fireEvent.click(screen.getByText(/Generate a Meal Plan/i));

    const input = screen.getByPlaceholderText(/Enter meal plan name/i);
    fireEvent.change(input, { target: { value: "TestPlan" } });

    expect(input.value).toBe("TestPlan");

    const input2 = screen.getByPlaceholderText(/Begin your journey right here, right now/i);

    fireEvent.change(input2, { target: { value: "Test user input" } });

    expect(input2.value).toBe("Test user input");

});