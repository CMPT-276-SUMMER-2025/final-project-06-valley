import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import Rename from "../src/components/RenameMealPlan"

describe ("Rename meal plan component", () => {
    it("Rename modal appears", () => {
        render(<Rename name="Plan A" onRenameComplete={() => {}} onCancel={() => {}} />);

        expect(screen.queryByText("Rename Your Meal Plan")).not.toBeInTheDocument();
        expect(screen.queryByPlaceholderText("Enter a new name")).not.toBeInTheDocument();

        fireEvent.click(screen.getByText("Rename Meal Plan"));

        expect(screen.queryByText("Rename Your Meal Plan")).toBeInTheDocument();
        expect(screen.queryByPlaceholderText("Enter a new name")).toBeInTheDocument();
    })

    it("renders and updates input value", () => {
        render(<Rename name="Plan A" onRenameComplete={() => {}} onCancel={() => {}} />);
        fireEvent.click(screen.getByText("Rename Meal Plan"))

        const input = screen.getByPlaceholderText("Enter a new name");
        fireEvent.change(input, {target: {value: "My Plan 2"}});
        
        expect(input.value).toBe("My Plan 2");
    });

    it("calls onRenameComplete with trimmed name when Rename button is clicked", () => {
        const onRenameCompleteMock = jest.fn();

        render(<Rename name="Plan A" onRenameComplete={onRenameCompleteMock} onCancel={() => {}}/>)
        
        fireEvent.click(screen.getByText("Rename Meal Plan"))
        
        const input = screen.getByPlaceholderText("Enter a new name");

        fireEvent.change(input, {target: {value: "   TestPlan   "}});
        fireEvent.click(screen.getByText("Rename"));
        

        expect(onRenameCompleteMock).toHaveBeenCalledWith("Plan A", "TestPlan");

    })

    it("calls onCancel when the Cancel button is clicked", () => {
        const onCancelMock = jest.fn()
        render(<Rename name="Plan A" onRenameComplete={() => {}} onCancel={onCancelMock}/>)

        fireEvent.click(screen.getByText("Rename Meal Plan"))
        fireEvent.click(screen.getByText("Cancel"))

        expect(onCancelMock).toHaveBeenCalled()
        
    })
})


/* rename test:
1. check if the new name properly trims
2. check if input properly triggers event listener   
3. the pop up appears
4. cancel button works */