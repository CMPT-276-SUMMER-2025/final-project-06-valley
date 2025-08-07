import React, {useState} from "react";
import { calculateCalories, calculateFat, calculateCarohydrates, calculateProtein, calculateSodium, calculateSugar} from "../utils/mealPlanUtil";
import styles from "../styles/AddFoodForm.module.css"
import Button from "../components/Button"
import exitButton from "../assets/AddFoodMenu/exit.png"
import { addFoodToMealPlan } from "../utils/mealPlanUtil";

/**
 * AddFoodForm Component
 * 
 * A form component for adding food items to meal plans with specified amounts.
 * Handles validation, error display, and integrates with meal plan utilities.
 * 
 * @param {Object} props - Component props
 * @param {Object} props.foodItem - Food item object containing nutritional data and product information
 * @param {string} props.mealPlanName - Name of the meal plan to add food to
 * @param {string} props.day - Day of the week (e.g., "Monday", "Tuesday")
 * @param {string} props.mealType - Type of meal ("Breakfast", "Lunch", "Dinner", "Snack")
 * @param {Function} props.onAdded - Callback function called when food is successfully added
 * @param {Function} props.onClose - Callback function to close the form
 * 
 * @returns {JSX.Element} The AddFoodForm component
 */
export default function AddFoodForm({foodItem, mealPlanName, day, mealType, onAdded, onClose}) {
    // State for tracking the amount of food to add (in grams)
    const [amount, setAmount] = useState("");
    
    // State for displaying validation error messages
    const [error, setError] = useState("")

    /**
     * Handles the add food action
     * Validates input and adds food item to meal plan using utility function
     * Triggers success callbacks and closes form on successful addition
     * Displays error message if validation fails
     */
    function handleAdd() {
        try {
            // Attempt to add food item to meal plan with provided details
            const addedFood = addFoodToMealPlan({
                foodItem,
                mealPlanName,
                day,
                mealType,
                amount
            });

            // If addition is successful and callback exists, trigger it
            if (onAdded) {
                onAdded(addedFood);
                onClose(); // Close the form after successful addition
            }
            
            // Close form regardless of callback existence
            if (onClose) onClose();

        } catch (error) {
            // Display validation error message (likely for invalid amount)
            setError("**Please enter a value over 0!**");
        }
    }

    return (
        <div className={styles.container}>
            {/* Exit button container with close functionality */}
            <div className={styles.exitContainer}>
                <button className={styles.exitButton} onClick={onClose}>
                    <img className={styles.exitImage} src={exitButton} alt="exit button"/>
                </button>
            </div>

            {/* Form header */}
            <h1 className={styles.title}>Add Item</h1>
            
            {/* Display product name from food item */}
            <p className={styles.productName}>{foodItem.product_name}</p>
            
            {/* Conditional error message display */}
            {error && (<p className={styles.errorText}>{error}</p>)}
            
            {/* Amount input field - accepts numeric values for grams */}
            <input 
                className={styles.input} 
                type="number" 
                placeholder="Enter amount in grams" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
            />
            
            {/* Submit button with custom styling */}
            <Button 
                text="Add to Meal" 
                bvarient="darkerGreen" 
                tvariant="textStyle1" 
                onClick={handleAdd}
            />
        </div>
    )
}