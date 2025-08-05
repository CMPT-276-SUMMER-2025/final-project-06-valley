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

test("shows placeholder data when no meals are logged", () => {
  render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Should show equal placeholder values (1, 1, 1)
  expect(screen.getByText("Protein: 1")).toBeInTheDocument();
  expect(screen.getByText("Carbohydrates: 1")).toBeInTheDocument();
  expect(screen.getByText("Fats: 1")).toBeInTheDocument();
  
  // Legend should show 0g for all macros
  expect(screen.getByText(/Protein \(0g\)/)).toBeInTheDocument();
  expect(screen.getByText(/Carbohydrates \(0g\)/)).toBeInTheDocument();
  expect(screen.getByText(/Fats \(0g\)/)).toBeInTheDocument();
});