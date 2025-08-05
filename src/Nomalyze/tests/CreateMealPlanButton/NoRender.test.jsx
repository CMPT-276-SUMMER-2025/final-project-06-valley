import { render, screen, fireEvent } from "@testing-library/react";
import CreateMealPlan from "../../src/components/CreateMealPlanButton";
import React from "react";

beforeEach(() => 
{
    localStorage.clear();
});

test("does not render when trigger is false", () => 
{
    const { container } = render(<CreateMealPlan trigger={false} />);
    expect(container.firstChild).toBeNull();
});