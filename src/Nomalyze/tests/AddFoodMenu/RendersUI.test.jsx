import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AddFoodMenu from "../../src/components/AddFoodMenu";


export function RendersUI () {
    expect(screen.getByText("Add Food")).toBeInTheDocument();
    expect(screen.getByAltText("Scan a Barcode Button")).toBeInTheDocument();
    expect(screen.getByText("History")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search for a food")).toBeInTheDocument();
}

test("renders main UI elements", () => {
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

  RendersUI();
  
  });