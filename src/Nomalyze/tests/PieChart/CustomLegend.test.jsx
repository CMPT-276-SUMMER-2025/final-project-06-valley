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

test("renders custom legend with correct colors", () => {
  render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  // Find all color boxes
  const colorBoxes = screen.getAllByRole("generic").filter(el => 
    el.style.backgroundColor
  );

  // Should have 3 color boxes with specific colors
  expect(colorBoxes).toHaveLength(3);
  expect(colorBoxes[0]).toHaveStyle({ backgroundColor: "rgb(84, 232, 172)" }); // #54E8AC
  expect(colorBoxes[1]).toHaveStyle({ backgroundColor: "rgb(79, 195, 247)" }); // #4FC3F7  
  expect(colorBoxes[2]).toHaveStyle({ backgroundColor: "rgb(230, 255, 147)" }); // #E6FF93
});