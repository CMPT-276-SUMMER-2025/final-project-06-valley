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

// Mock global URL.createObjectURL (not implemented in jsdom)
global.URL.createObjectURL = jest.fn(() => "mock-url");

// Mock fetch response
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

// In your RenderBarcodeScan helper:
export async function RenderBarcodeScan () {
  // Click the button to open the barcode scan overlay
  const scanButton = screen.getByRole("button", { name: /scan a barcode button/i });
  fireEvent.click(scanButton);

  // Now the file input should be present
  const file = new File(["dummy content"], "example.png", { type: "image/png" });
  const fileInput = await screen.findByTestId("file-input");
  fireEvent.change(fileInput, { target: { files: [file] } });

  // ...rest of your assertions
}

test("renders uploaded image and fetched product data", async () => {
  render(<BarcodeScan onClose={() => {}} mealPlanName="Test Plan" />);

  await RenderBarcodeScan();

});
