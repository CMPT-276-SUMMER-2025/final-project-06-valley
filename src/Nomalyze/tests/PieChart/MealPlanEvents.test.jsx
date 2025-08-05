import "@testing-library/jest-dom";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import NutritionPieChart from "../../src/components/PieChart";

// Mock recharts components
jest.mock("recharts", () => ({
  PieChart: ({ children, width, height }) => (
    <div data-testid="pie-chart" data-width={width} data-height={height}>
      {children}
    </div>
  ),
  Pie: ({ data, label, children }) => (
    <div data-testid="pie" data-has-labels={!!label}>
      {data.map((item, index) => (
        <div key={index} data-testid={`pie-slice-${index}`}>
          {item.name}: {item.value}
        </div>
      ))}
      {children}
    </div>
  ),
  Cell: ({ fill }) => <div data-testid="pie-cell" data-fill={fill}></div>,
  Tooltip: ({ content }) => <div data-testid="pie-tooltip">{content}</div>
}));

// Mock CSS modules
jest.mock("../../src/styles/PieChart.module.css", () => ({
  rightPanel: "rightPanel",
  chartLayout: "chartLayout", 
  leftChartInfo: "leftChartInfo",
  chartTitle: "chartTitle",
  customLegend: "customLegend",
  legendItem: "legendItem",
  colorBox: "colorBox",
  chartWrapper: "chartWrapper",
  noMeals: "noMeals"
}));

// Helper function to create mock meal plan data
const createMockMealPlanData = (protein = 0, carbs = 0, fat = 0) => ({
  "TestPlan": {
    "Monday": {
      "Breakfast": {
        items: [{ protein: protein / 4, carbs: carbs / 4, fat: fat / 4 }]
      },
      "Lunch": {
        items: [{ protein: protein / 4, carbs: carbs / 4, fat: fat / 4 }]
      },
      "Dinner": {
        items: [{ protein: protein / 4, carbs: carbs / 4, fat: fat / 4 }]
      },
      "Snack": {
        items: [{ protein: protein / 4, carbs: carbs / 4, fat: fat / 4 }]
      }
    }
  }
});

beforeEach(() => {
  localStorage.clear();
});

test("listens for mealPlanUpdated events", async () => {
  const mockData = createMockMealPlanData(10, 20, 5);
  localStorage.setItem("MealPlans", JSON.stringify(mockData));

  render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show initial data
  expect(screen.getByText("Protein: 10")).toBeInTheDocument();

  // Update localStorage and dispatch event
  const updatedData = createMockMealPlanData(20, 40, 10);
  localStorage.setItem("MealPlans", JSON.stringify(updatedData));
  
  // Dispatch the event that the component listens for
  const event = new Event('mealPlanUpdated');
  window.dispatchEvent(event);

  // Should show updated data
  await waitFor(() => {
    expect(screen.getByText("Protein: 20")).toBeInTheDocument();
    expect(screen.getByText("Carbohydrates: 40")).toBeInTheDocument();
    expect(screen.getByText("Fats: 10")).toBeInTheDocument();
  });
});