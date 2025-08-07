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

test("processes all meal types correctly", () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": { items: [{ protein: 5, carbs: 10, fat: 2 }] },
        "Lunch": { items: [{ protein: 8, carbs: 15, fat: 3 }] },
        "Dinner": { items: [{ protein: 12, carbs: 20, fat: 5 }] },
        "Snack": { items: [{ protein: 3, carbs: 8, fat: 1 }] }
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

  // Should sum all meal types: 5+8+12+3=28 protein, 10+15+20+8=53 carbs, 2+3+5+1=11 fat
  expect(screen.getByText("Protein: 28")).toBeInTheDocument();
  expect(screen.getByText("Carbohydrates: 53")).toBeInTheDocument();
  expect(screen.getByText("Fats: 11")).toBeInTheDocument();
});