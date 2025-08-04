import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddFoodMenu from "../../src/components/AddFoodMenu";
import { RendersUI } from "./RendersUI.test";
import { RenderBarcodeScan } from "./BarcodeScan.test";
import { SearchFood } from "./SearchBar.test";


beforeEach(() => {
  jest.clearAllMocks();
  // If you use localStorage or fetch, clear/mocks here as well
});

test("integration: AddFoodMenu UI, barcode scan, and search all work together", async () => {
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

  // Check main UI
  RendersUI();

  // Simulate barcode scan flow
  await RenderBarcodeScan();

  // Simulate search and add flow
  await SearchFood();
});