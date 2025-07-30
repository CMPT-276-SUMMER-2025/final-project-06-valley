import "@testing-library/jest-dom"
import React from "react"
import {render, screen, fireEvent} from "@testing-library/react"
import YourMealPlans from "../src/pages/YourMealPlans"
import { BrowserRouter } from "react-router-dom"
import { TextEncoder, TextDecoder } from 'util';

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("YourMealPlans", () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it ("Test UI for when there are no meal plans", () => {
        renderWithRouter(<YourMealPlans />);
        expect(screen.queryByText(/Nothing here so far! Create a new meal plan/i));
    })

    it ("Test UI for when there are meal plans", () => {
        const mockPlans = {
            "Plan 1" : {
                name: "Plan 1",
                Breakfast: {
                    items: [],
                },
                Lunch: {
                    items: [],
                },
                Dinner: {
                    items: [],
                },
                Snack: {
                    items: [],
                }
            },
                        
            "Plan 2" : 
                {name: "Plan 2",
                Breakfast: {
                    items: [],
                },
                Lunch: {
                    items: [],
                },
                Dinner: {
                    items: [],
                },
                Snack: {
                    items: [],
                },
            },
        }

        localStorage.setItem("MealPlans", JSON.stringify(mockPlans))

        renderWithRouter(<YourMealPlans />);

        expect(screen.getByText("Plan 1")).toBeInTheDocument();
        expect(screen.getByText("Plan 2")).toBeInTheDocument();
    })

    it ("toggles options menu when clicking dots button", () => {
        const plans = {
        "Plan A": { name: "Plan A", items: [] },
        };
        localStorage.setItem("MealPlans", JSON.stringify(plans));

        renderWithRouter(<YourMealPlans />);

        const dotsButton = screen.getByRole("button", { name: /3 dots/i }); // or use alt text for the img
        fireEvent.click(dotsButton);

        expect(screen.getByText("Rename Meal Plan")).toBeInTheDocument();
    });

    it ("Rename logic updates localStorage and UI", () => {
        const mockData = {
        "Old Plan": { name: "Old Plan", Breakfast: { items: [] } }
        };
        localStorage.setItem("MealPlans", JSON.stringify(mockData));

        renderWithRouter(<YourMealPlans />);
        const dotsButton = screen.getByRole("button", { name: /3 dots/i });
        fireEvent.click(dotsButton);

        const renameButton = screen.getByText(/rename meal plan/i);
        fireEvent.click(renameButton);

        const input = screen.getByPlaceholderText(/enter a new name/i);
        fireEvent.change(input, { target: { value: "New Plan " } });

        const confirmButton = screen.getByText("Rename");
        fireEvent.click(confirmButton);

        expect(localStorage.getItem("MealPlans")).toContain("New Plan");
        expect(screen.getByText("New Plan")).toBeInTheDocument();
        expect(screen.queryByText("Old Plan")).not.toBeInTheDocument();
    });

    it ("5. Delete logic removes from localStorage and UI", () => {
        const mockData = {
        "DeleteMe": { name: "DeleteMe", Breakfast: { items: [] } }
        };
        localStorage.setItem("MealPlans", JSON.stringify(mockData));

        renderWithRouter(<YourMealPlans />);
        const dotsButton = screen.getByRole("button", { name: /3 dots/i });
        fireEvent.click(dotsButton);

        const deleteButton = screen.getByText(/delete meal plan/i);
        fireEvent.click(deleteButton);

        const yesButton = screen.getByText("Yes");
        fireEvent.click(yesButton);

        expect(localStorage.getItem("MealPlans")).not.toContain("DeleteMe");
        expect(screen.queryByText("DeleteMe")).not.toBeInTheDocument();
    });

    it ("6. Clicking 'No' cancels deletion warning", () => {
        const mockData = {
        "KeepMe": { name: "KeepMe", Breakfast: { items: [] } }
        };
        localStorage.setItem("MealPlans", JSON.stringify(mockData));

        renderWithRouter(<YourMealPlans />);
        const dotsButton = screen.getByRole("button", { name: /3 dots/i });
        fireEvent.click(dotsButton);

        const deleteButton = screen.getByText(/delete meal plan/i);
        fireEvent.click(deleteButton);

        const noButton = screen.getByText("No");
        fireEvent.click(noButton);

        expect(screen.queryByText(/are you sure you want delete/i)).not.toBeInTheDocument();
        expect(screen.getByText("KeepMe")).toBeInTheDocument();
    });

})