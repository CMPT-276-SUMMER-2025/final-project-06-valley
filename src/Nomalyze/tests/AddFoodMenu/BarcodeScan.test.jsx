import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BarcodeScan from "../../src/components/BarcodeScan";

jest.mock("@zxing/library", () => ({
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

test("renders uploaded image and fetched product data", async () => 
{
    render(<BarcodeScan onClose={() => 
    {}} mealPlanName="Test Plan" />);

    const file = new File(["dummy content"], "example.png", { type: "image/png" });

    const fileInput = screen.getByTestId("file-input"); // add data-testid="file-input" to your input for easier testing
    fireEvent.change(fileInput, { target: { files: [file] } });

    const productName = await screen.findByText("Mock Product");
    expect(productName).toBeInTheDocument();

    expect(screen.getByText(/Brand: Mock Brand/)).toBeInTheDocument();
});
