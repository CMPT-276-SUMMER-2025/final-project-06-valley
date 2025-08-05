import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Rename from "../../../src/components/RenameMealPlan";

test ("renders and updates input value", () => 
{
    render(<Rename name="Plan A" onRenameComplete={() => 
    {}} onCancel={() => 
    {}} />);
    fireEvent.click(screen.getByText("Rename Meal Plan"));

    const input = screen.getByPlaceholderText("Enter a new name");
    fireEvent.change(input, { target: { value: "My Plan 2" } });
    
    expect(input.value).toBe("My Plan 2");
});