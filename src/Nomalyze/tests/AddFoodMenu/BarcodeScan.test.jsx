import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom"
import BarcodeScan from "../../src/components/BarcodeScan";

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


export async function RenderBarcodeScan () {
  const file = new File(["dummy content"], "example.png", { type: "image/png" });
  const fileInput = await screen.findByTestId("file-input");

  fireEvent.change(fileInput, { target: { files: [file] } });

  return {
    productName: await screen.findByText("Mock Product"),
    brand: await screen.findByText("Brand: Mock Brand"),
    barcode: await screen.findByText(/Scanned Barcode: 1234567890/),
    calories: await screen.findByText(/Calories per 100 gram: 100/)
  };
}

test("renders uploaded image and fetched product data", async () => {
  render(<BarcodeScan onClose={() => {}} mealPlanName="Test Plan" />);

  const {productName} = await RenderBarcodeScan()

  expect(productName).toBeInTheDocument();

});

