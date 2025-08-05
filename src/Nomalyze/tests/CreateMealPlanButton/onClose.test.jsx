import { render, screen, fireEvent } from "@testing-library/react";
import CreateMealPlan from "../../src/components/CreateMealPlanButton";
import React from "react";

beforeEach(() => 
{
    localStorage.clear();
});

test("calls onClose when cancel button clicked", () => 
{
    const onCloseMock = jest.fn();

    render(<CreateMealPlan trigger={true} onClose={onCloseMock} onDone={() => 
    {}} />);

    const cancelButton = screen.getByText(/cancel/i);
    fireEvent.click(cancelButton);

    expect(onCloseMock).toHaveBeenCalled();
});
