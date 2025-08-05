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

test("handles missing nutrition values in meal items", () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": {
          items: [
            { protein: 10 }, // missing carbs and fat
            { carbs: 20 }, // missing protein and fat  
            { fat: 5 }, // missing protein and carbs
            {} // missing all values
          ]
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

  // Should handle missing values as 0
  expect(screen.getByText("Protein: 10")).toBeInTheDocument();
  expect(screen.getByText("Carbohydrates: 20")).toBeInTheDocument();
  expect(screen.getByText("Fats: 5")).toBeInTheDocument();
});