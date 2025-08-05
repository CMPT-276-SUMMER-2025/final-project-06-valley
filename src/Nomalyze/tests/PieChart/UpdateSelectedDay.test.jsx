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

beforeEach(() => {
  localStorage.clear();
});

test("updates when selectedDay prop changes", async () => {
  const mockData = {
    "TestPlan": {
      "Monday": {
        "Breakfast": { items: [{ protein: 10, carbs: 20, fat: 5 }] }
      },
      "Tuesday": {
        "Breakfast": { items: [{ protein: 15, carbs: 25, fat: 8 }] }
      }
    }
  };
  localStorage.setItem("MealPlans", JSON.stringify(mockData));

  const { rerender } = render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show Monday data
  expect(screen.getByText("Protein: 10")).toBeInTheDocument();

  // Change to Tuesday
  rerender(
    <NutritionPieChart 
      selectedDay="Tuesday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show Tuesday data
  await waitFor(() => {
    expect(screen.getByText("Protein: 15")).toBeInTheDocument();
  });
});