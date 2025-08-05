import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Rename from "../../../src/components/RenameMealPlan";

test ("calls onCancel when the Cancel button is clicked", () => 
{
    const onCancelMock = jest.fn();
    render(<Rename name="Plan A" onRenameComplete={() => 
    {}} onCancel={onCancelMock}/>);

    fireEvent.click(screen.getByText("Rename Meal Plan"));
    fireEvent.click(screen.getByText("Cancel"));

    expect(onCancelMock).toHaveBeenCalled();
    
});