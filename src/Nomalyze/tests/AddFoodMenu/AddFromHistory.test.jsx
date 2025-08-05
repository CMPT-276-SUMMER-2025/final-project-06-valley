import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodMenu from "../../src/components/AddFoodMenu";

// Mock AddFoodForm
jest.mock("../../src/components/AddFoodForm", () => 
{
    const React = require("react");
    return React.forwardRef((props, ref) =>
        React.createElement(
            "div",
            { "data-testid": "AddFoodForm-mock" },
            "AddFoodFormMock",
            React.createElement("button", { onClick: props.onClose }, "Close Scan")
        )
    );
});

beforeEach(() => 
{
    // mock history in localStorage
    const mockHistory = [
        {
            product_name: "Apple",
            brands: "FreshCo"
        }
    ];
    localStorage.setItem("History", JSON.stringify(mockHistory));
});

test("Opens AddFoodForm when adding from history", async () => 
{
    render(
        <AddFoodMenu
            mealPlanName="TestMealPlan"
            isOpen={true}
            onClose={jest.fn()}
            onAddFood={jest.fn()}
            day="Sunday"
            mealType="Dinner"
        />
    );

    // Click the add button (inside history card)
    const addButton = screen.getByRole("button", { name: "" });
    fireEvent.click(addButton);

    // Wait for mocked AddFoodForm to appear
    expect(await screen.findByTestId("AddFoodForm-mock")).toBeInTheDocument();
});
