import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Rename from "../../../src/components/RenameMealPlan";

test ("Rename modal appears", () => 
{
    render(<Rename name="Plan A" onRenameComplete={() => 
    {}} onCancel={() => 
    {}} />);

    expect(screen.queryByText("Rename Your Meal Plan")).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Enter a new name")).not.toBeInTheDocument();

    fireEvent.click(screen.getByText("Rename Meal Plan"));

    expect(screen.queryByText("Rename Your Meal Plan")).toBeInTheDocument();
    expect(screen.queryByPlaceholderText("Enter a new name")).toBeInTheDocument();
});