import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddFoodMenu from "../../src/components/AddFoodMenu";
import { RendersUI } from "./RendersUI.test";
import { RenderBarcodeScan } from "./BarcodeScan.test";
import { SearchFood } from "./SearchBar.test";

// Mock AddFoodForm to include the input with placeholder "Enter amount in grams"
jest.mock('../../src/components/AddFoodForm', () => (props) => (
  <div data-testid="add-food-form">
    AddFoodForm Mock - {props.foodItem?.product_name || "No Product"}
    <input placeholder="Enter amount in grams" />
    <button onClick={props.onClose}>Close</button>
  </div>
));

jest.mock('@zxing/library', () => ({
  BrowserMultiFormatReader: jest.fn().mockImplementation(() => ({
    decodeFromImageUrl: jest.fn(() => Promise.resolve({
      getText: () => "1234567890"
    }))
  }))
}));

global.URL.createObjectURL = jest.fn(() => "mock-url");

// Setup different fetch mocks for search and barcode scan URLs
beforeEach(() => {
  jest.clearAllMocks();

  global.fetch = jest.fn((url) => {
    if (url.includes("search.pl")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          products: [
            {
              product_name: "Mock Product",
              brands: "Mock Brand",
              code: "123456",
              image_front_url: "http://example.com/image.jpg"
            }
          ]
        }),
      });
    } else if (url.includes("api/v0/product/")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          status: 1,
          product: {
            product_name: "Mock Product",
            brand: "Mock Brand",
            nutriments: { "energy-kcal": 100 },
            allergens: "None",
            image_front_url: "http://example.com/image.jpg"
          }
        }),
      });
    } else {
      return Promise.reject(new Error("Unknown URL"));
    }
  });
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

  // Render UI elements (not async)
  RendersUI();

  // Click to open barcode scanner and scan
  fireEvent.click(screen.getByAltText("Scan a Barcode Button"));

  // Wait for barcode scan UI to render product info
  const { productName, brand, barcode, calories } = await RenderBarcodeScan();

  expect(productName).toBeInTheDocument();
  expect(brand).toBeInTheDocument();
  expect(barcode).toBeInTheDocument();
  expect(calories).toBeInTheDocument();

  // Perform the search and add form workflow, awaiting it to complete
  await SearchFood();

});
