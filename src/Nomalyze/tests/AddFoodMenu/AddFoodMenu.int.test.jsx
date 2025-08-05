import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddFoodMenu from "../../src/components/AddFoodMenu";
import { RendersUI } from "./RendersUI.test";
import { RenderBarcodeScan } from "./BarcodeScan.test";
import { SearchFood } from "./SearchBar.test";

beforeEach(() => {
  jest.clearAllMocks();
  // If you use localStorage or fetch, clear/mocks here as well
});

jest.mock('@zxing/library', () => ({
  BrowserMultiFormatReader: jest.fn().mockImplementation(() => ({
    decodeFromImageUrl: jest.fn(() => Promise.resolve({
      getText: () => "1234567890"
    }))
  }))
}));


global.URL.createObjectURL = jest.fn(() => "mock-url");

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({
      status: 1,
      product: {
        product_name: "Mock Product",
        brand: "Mock Brand",
        nutriments: { "energy-kcal": 100 },
        allergens: "None",
        image_front_url: "http://example.com/image.jpg"
      }
    })
  })
);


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

  RendersUI(); // checks visible UI parts

  fireEvent.click(screen.getByAltText("Scan a Barcode Button")); 

  const { productName, brand, barcode, calories } = await RenderBarcodeScan();

  expect(productName).toBeInTheDocument();
  expect(brand).toBeInTheDocument();
  expect(barcode).toBeInTheDocument();
  expect(calories).toBeInTheDocument();
  
  fireEvent.click(screen.getByPlaceholderText("Search for a food"));

});
