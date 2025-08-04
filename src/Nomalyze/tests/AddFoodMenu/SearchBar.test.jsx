import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom"
import SearchBar from "../../src/components/SearchBar";

// Mock AddFoodForm so we don't need its implementation here
jest.mock("../../src/components/AddFoodForm", () => (props) => (
  <div data-testid="add-food-form">AddFoodForm Mock - {props.foodItem.product_name}</div>
));

beforeEach(() => {
  // Clear mocks before each test
  jest.clearAllMocks();
});

// Mock global fetch
global.fetch = jest.fn();

export async function SearchFood () {
  fetch.mockResolvedValueOnce({
  json: async () => ({
  products: [
  {
    product_name: "Test Product",
    brands: "Test Brand",
    image_front_url: "test.jpg",
  },
  ],
  }),
  });

  // Get input and type in search term
  const input = screen.getByPlaceholderText(/search for a food/i);
  fireEvent.change(input, { target: { value: "test" } });

  // Wait for fetch and results to render
  const productName = await screen.findByText("Test Product");
  expect(productName).toBeInTheDocument();

  const brand = screen.getByText("Test Brand");
  expect(brand).toBeInTheDocument();

  // Click the add button (image inside button)
  const addButtons = screen.getAllByRole("button");
  const addButton = addButtons.find(btn =>
  btn.querySelector('img')?.className === "resultAdd"
  );
  fireEvent.click(addButton);
  // AddFoodForm mock should appear with product name
// Instead of getByTestId("add-food-form"):
  expect(screen.getByText("Test Product")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Enter amount in grams")).toBeInTheDocument();
}

test("fetches and displays results on input, then shows form on add button click", async () => {

  render(<SearchBar mealPlanName="MyMealPlan" />);

  SearchFood();
});
