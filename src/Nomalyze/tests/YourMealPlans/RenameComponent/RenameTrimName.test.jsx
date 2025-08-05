import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Rename from "../../../src/components/RenameMealPlan";

test ("calls onRenameComplete with trimmed name when Rename button is clicked", () => 
{
    const onRenameCompleteMock = jest.fn();

    render(<Rename name="Plan A" onRenameComplete={onRenameCompleteMock} onCancel={() => 
    {}}/>);
    
    fireEvent.click(screen.getByText("Rename Meal Plan"));
    
    const input = screen.getByPlaceholderText("Enter a new name");

    fireEvent.change(input, { target: { value: "   TestPlan   " } });
    fireEvent.click(screen.getByText("Rename"));
    

    expect(onRenameCompleteMock).toHaveBeenCalledWith("Plan A", "TestPlan");

});