import { render, screen, fireEvent } from "@testing-library/react";
import CreateMealPlan from "../../src/components/CreateMealPlanButton";
import React from "react";

beforeEach(() => 
{
    localStorage.clear();
});


test("saves meal plan to localStorage and calls onDone on submit", () => 
{
    const onDoneMock = jest.fn();

    render(<CreateMealPlan trigger={true} onClose={() => 
    {}} onDone={onDoneMock} />);

    const input = screen.getByPlaceholderText(/input meal plan name/i);
    const doneButton = screen.getByText(/done/i);

    fireEvent.change(input, { target: { value: "TestPlan" } });
    fireEvent.click(doneButton);

    // Check localStorage updated
    const mealPlans = JSON.parse(localStorage.getItem("MealPlans"));
    expect(mealPlans).toHaveProperty("TestPlan");
    expect(mealPlans["TestPlan"].name).toBe("TestPlan");

    // onDone called with meal plan name
    expect(onDoneMock).toHaveBeenCalledWith("TestPlan");

    // Input cleared after submit
    expect(input.value).toBe("");
});