import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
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

test("cleans up event listener on unmount", () => {
  const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
  
  const { unmount } = render(
    <NutritionPieChart 
      selectedDay="Monday" 
      mealPlanName="TestPlan" 
    />
  );

  unmount();

  expect(removeEventListenerSpy).toHaveBeenCalledWith(
    'mealPlanUpdated', 
    expect.any(Function)
  );

  removeEventListenerSpy.mockRestore();
});