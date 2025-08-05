import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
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

beforeEach(() => {
  localStorage.clear();
});

test("rounds decimal values to two places", () => {
  // Create data with precise decimals
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": {
          items: [{ protein: 5.678, carbs: 12.345, fat: 3.987 }]
        }
      }
    }
  };
  localStorage.setItem("MealPlans", JSON.stringify(mockData));

  render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should display rounded values
  expect(screen.getByText("Protein: 5.68")).toBeInTheDocument();
  expect(screen.getByText("Carbohydrates: 12.35")).toBeInTheDocument();
  expect(screen.getByText("Fats: 3.99")).toBeInTheDocument();

  // Legend should also show rounded values
  expect(screen.getByText(/Protein \(5.68g\)/)).toBeInTheDocument();
  expect(screen.getByText(/Carbohydrates \(12.35g\)/)).toBeInTheDocument();
  expect(screen.getByText(/Fats \(3.99g\)/)).toBeInTheDocument();
});