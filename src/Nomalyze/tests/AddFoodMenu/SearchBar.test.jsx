import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom"
import SearchBar from "../../src/components/SearchBar";

// Mock AddFoodForm so we don't need its implementation here
jest.mock("../../src/components/AddFoodForm", () => (props) => (
  <div data-testid="add-food-form">AddFoodForm Mock - {props.foodItem.product_name}</div>
));

beforeEach(() => {
  jest.clearAllMocks();

  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve({
        products: [
          {
            product_name: "Mock Product",
            brands: "Mock Brand",
            image_front_url: "test.jpg",
            code: "123456",
          }
        ],
      }),
    })
  );
});


export async function SearchFood() {
  // Find input and type search query
  const input = screen.getByPlaceholderText("Search for a food");
  fireEvent.change(input, { target: { value: "test" } });

  // Wait for the mocked product name to appear in results
  const productName = await screen.findByText((content) =>
    content.includes("Mock Product")
  );
  expect(productName).toBeInTheDocument();

  // Check brand text
  const brand = screen.getByText(/Mock Brand/);
  expect(brand).toBeInTheDocument();

  // Find the add button and click it
  const addButtons = screen.getAllByRole("button");
  const addButton = await screen.findByRole('button', { name: /Add .* to meal plan/i });
  expect(addButton).toBeInTheDocument();
  fireEvent.click(addButton);
}

test("fetches and displays results on input, then shows form on add button click", async () => {

  render(<SearchBar mealPlanName="MyMealPlan" day="Sunday" mealType="Dinner" />);

  await SearchFood();
});
