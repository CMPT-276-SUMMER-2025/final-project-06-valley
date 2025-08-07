import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css"
import {useState} from "react"

/**
 * CreateMealPlan Component
 * 
 * A modal popup component for creating new meal plans.
 * Handles name input validation, duplicate checking, and localStorage persistence.
 * Creates a complete weekly meal plan structure with all days and meal types.
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.trigger - Controls whether the modal is visible
 * @param {Function} props.onClose - Callback function to close the modal
 * @param {Function} props.onDone - Callback function called when meal plan is created successfully
 * 
 * @returns {JSX.Element|null} The CreateMealPlan modal or null if not triggered
 */
export default function CreateMealPlan({trigger, onClose, onDone}) {
    
    // State for storing the meal plan name input
    const [name, setName] = useState("")
    
    // State for showing duplicate name warning
    const [duplicate, setDuplicate] = useState(null)

    // Don't render component if not triggered
    if (!trigger) return null;

    /**
     * Handles input change for meal plan name
     * Updates the name state as user types
     * 
     * @param {Event} event - Input change event
     */
    const handleInputChange= (event) => {
        setName(event.target.value)
    }

    /**
     * DuplicateWarning Component
     * 
     * A temporary warning message that auto-disappears after 3 seconds.
     * Displayed when user tries to create a meal plan with an existing name.
     * 
     * @param {Object} props - Component props
     * @param {Function} props.onClose - Function to hide the warning
     * 
     * @returns {JSX.Element} Warning message component
     */
    function DuplicateWarning({ onClose }) {
        // Auto-hide warning after 3 seconds using useEffect
        React.useEffect(() => {
            const timer = setTimeout(() => {
                onClose();
            }, 3000); // hides after 3 seconds

            // Cleanup timer on component unmount
            return () => clearTimeout(timer);
        }, [onClose]);

        return (
            <div className={styles.duplicateContainer}>
                <h1 className={styles.warn}>This name is already in use! Please try another name</h1>
            </div>
        );
    }

    /**
     * Handles form submission and meal plan creation
     * Validates name uniqueness, creates meal plan structure, and saves to localStorage
     * 
     * @param {Event} event - Form submission event
     */
    const handleSubmit = (event) => {
        // Prevent default form submission behavior
        event.preventDefault();
        
        // Retrieve existing meal plans from localStorage
        const allmealPlansJSON = localStorage.getItem("MealPlans")
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {}

        // Check if meal plan name already exists
        if (allmealPlans[name]) {
            setDuplicate(true);
            return;
        }

        /**
         * Create complete meal plan structure
         * Each day contains four meal types (Breakfast, Lunch, Dinner, Snack)
         * Each meal type has an empty items array for storing food items
         */
        allmealPlans[name] = {
            name: name,
            Sunday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
            Monday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
            Tuesday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
            Wednesday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
            Thursday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            }, 
            Friday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
            Saturday: {
                Breakfast: {items: []},
                Lunch: {items:[]},
                Dinner: {items:[]},
                Snack: {items:[]},
            },
        }

        // Save updated meal plans to localStorage
        localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
        
        // Trigger success callback with meal plan name
        onDone(name);
        
        // Reset form state
        setName("");
        setDuplicate(false);
    };
    
    return (
        <div className={styles.popupoverlay} onClick={() => setDuplicate(false)}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
                
                <form onSubmit={handleSubmit}>
                    {/* Name input field */}
                    <div className={styles.inputcontainer}>
                        <input 
                            className={styles.input} 
                            placeholder="Enter Meal Plan Name" 
                            type="text" 
                            value={name} 
                            onChange={handleInputChange} 
                        />
                    </div>
                    
                    {/* Action buttons */}
                    <div className={styles.buttoncontainer}>
                        <button type="submit" className={styles.button}>Done</button>
                        <button className={styles.button} onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
            
            {/* Conditionally render duplicate warning */}
            {duplicate && (
                <DuplicateWarning onClose={() => setDuplicate(false)}/>
            )}
        </div>
    )
}