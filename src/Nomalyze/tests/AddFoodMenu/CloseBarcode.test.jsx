import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodMenu from "../../src/components/AddFoodMenu";

// Mock child components that are imported inside AddFoodMenu
jest.mock("../../src/components/SearchBar", () => () => <div>SearchBarMock</div>);
jest.mock("../../src/components/BarcodeScan", () => 
{
    const React = require("react");
    return React.forwardRef((props, ref) =>
        React.createElement(
            "div",
            { "data-testid": "barcode-scan-mock" },
            "BarcodeScanMock",
            React.createElement("button", { onClick: props.onClose }, "Close Scan")
        )
    );
});

test("hides BarcodeScan overlay when onClose is called", async () => 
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

    fireEvent.click(screen.getByAltText("Scan a Barcode Button"));
    const overlay = await screen.findByTestId("barcode-scan-mock");
    expect(overlay).toBeInTheDocument();

    // Click the close button inside BarcodeScan mock
    fireEvent.click(screen.getByText("Close Scan"));

    // Wait for the overlay to be removed
    await waitFor(() => 
    {
        expect(screen.queryByTestId("barcode-scan-mock")).not.toBeInTheDocument();
    });
});