import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import MealGenerator from "../../src/components/MealGenerator";
import React from "react"
import '@testing-library/jest-dom';


jest.mock('@google/generative-ai', () => {
    return {
        GoogleGenerativeAI: jest.fn().mockImplementation(() => ({
        getGenerativeModel: () => ({
        generateContent: () => {
          throw new Error('AI error');
        }
      })
    }))
  };
});

jest.mock('../../src/utils/api', () => ({
  getApiKey: () => 'fake-api-key-for-tests',
}));

export async function MealGeneratorTest () {
  expect(screen.queryByText("Help Us Create Your Custom Meal Plan")).not.toBeInTheDocument();
  expect(screen.queryByText("Tell us about your current eating habits, health goals, and any dietary restrictions you may have. The more details you provide, the more personalized your meal plan will be!")).not.toBeInTheDocument();    
  expect(screen.queryByPlaceholderText("Enter a meal plan name")).not.toBeInTheDocument();
  expect(screen.queryByPlaceholderText("Begin your journey right here, right now")).not.toBeInTheDocument();

  fireEvent.click(screen.getByText("Generate a Meal Plan"));

  expect(await screen.findByText("Generate")).toBeInTheDocument();
  expect(await screen.findByText("Cancel")).toBeInTheDocument();

  expect(screen.queryByPlaceholderText("Enter meal plan name")).toBeInTheDocument();
  expect(screen.queryByPlaceholderText("Begin your journey right here, right now")).toBeInTheDocument();
}


test ("Meal generator appears", async () => {
    render(<MealGenerator />);

    MealGeneratorTest()
})