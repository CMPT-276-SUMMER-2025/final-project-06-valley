import "@testing-library/jest-dom"
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodMenu from "../src/components/AddFoodMenu";

// Mock child components that are imported inside AddFoodMenu
jest.mock("../src/components/SearchBar", () => () => <div>SearchBarMock</div>);
jest.mock("../src/components/BarcodeScan", () => {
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


describe("AddFoodMenu", () => {
  test("renders main UI elements", () => {
    render(<AddFoodMenu mealPlanName="TestMealPlan" />);
    
    expect(screen.getByText("Add Food")).toBeInTheDocument();
    expect(screen.getByAltText("My Meals Button")).toBeInTheDocument();
    expect(screen.getByAltText("Scan a Barcode Button")).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByText("SearchBarMock")).toBeInTheDocument();
  });

  test("shows BarcodeScan overlay when Scan a Barcode Button clicked", async () => {
    render(<AddFoodMenu mealPlanName="TestMealPlan" />);

    // Initially the barcode scan overlay is not rendered
    expect(screen.queryByTestId("barcode-scan-mock")).not.toBeInTheDocument();

    fireEvent.click(screen.getByAltText("Scan a Barcode Button"));

    // BarcodeScan overlay should appear
    expect(await screen.findByTestId("barcode-scan-mock")).toBeInTheDocument();
  });

  test("hides BarcodeScan overlay when onClose is called", async () => {
    render(<AddFoodMenu mealPlanName="TestMealPlan" />);

    fireEvent.click(screen.getByAltText("Scan a Barcode Button"));
    const overlay = await screen.findByTestId("barcode-scan-mock");
    expect(overlay).toBeInTheDocument();

    // Click the close button inside BarcodeScan mock
    fireEvent.click(screen.getByText("Close Scan"));

    // Wait for the overlay to be removed
    await waitFor(() => {
      expect(screen.queryByTestId("barcode-scan-mock")).not.toBeInTheDocument();
    });
  });
});
