import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodMenu from "../../src/components/AddFoodMenu";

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

test("renders main UI elements", () => 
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
    
    expect(screen.getByText("Add Food")).toBeInTheDocument();
    expect(screen.getByAltText("My Meals Button")).toBeInTheDocument();
    expect(screen.getByAltText("Scan a Barcode Button")).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText("SearchBarMock")).toBeInTheDocument();
});