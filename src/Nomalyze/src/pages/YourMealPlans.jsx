import styles from "../styles/YourMealPlans.module.css";
import dots from "../assets/YourMealPlans/dots.png";
import plusSign from "../assets/YourMealPlans/plusSign.png";
import CreateMealPlan from "../components/CreateMealPlanButton";
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import trash from "../assets/YourMealPlans/trash.png";
import Button from "../components/Button";
import Rename from "../components/RenameMealPlan";
import Footer from '../components/Footer.jsx';
import MealGenerator from "../components/MealGenerator";

/**
 * YourMealPlans Component
 * 
 * A comprehensive meal plan management page that displays all user's meal plans.
 * Features include viewing, creating, renaming, and deleting meal plans.
 * Integrates with localStorage for persistent data management and provides
 * multiple ways to create meal plans (manual creation and AI generation).
 * Uses consistent container alignment with navbar across all screen sizes.
 * 
 * @returns {JSX.Element} The complete meal plans management interface
 */
export default function YourMealPlans() {
    // State to control CreateMealPlan modal visibility
    const [show, setShow] = useState(false);
    
    // Hook for programmatic navigation between routes
    const navigate = useNavigate();
    
    // State to store the array of meal plans loaded from localStorage
    const [mealPlans, setMealPlans] = useState([]);
    
    // State to control which meal plan's options menu is currently open
    const [showOptions, setShowOptions] = useState(null);
    
    // State to control deletion warning modal and track which plan to delete
    const [warn, setWarn] = useState(null);

    /**
     * Effect hook to load meal plans from localStorage on component mount
     * Handles potential JSON parsing errors and ensures graceful fallback
     */
    useEffect(() => {
        try {
            // Retrieve meal plans from localStorage
            const stored = localStorage.getItem("MealPlans");
            const parsed = stored ? JSON.parse(stored) : {};

            // Convert object to array for easier iteration in render
            const plansArray = Object.values(parsed);
            setMealPlans(plansArray);
        } catch (e) {
            // Handle JSON parsing errors gracefully
            setMealPlans([]);
        }
    }, []);

    /**
     * Handles meal plan renaming functionality
     * Updates localStorage with new name and refreshes the meal plans list
     * Includes validation to prevent overwriting existing plans or renaming non-existent plans
     * 
     * @param {string} oldName - Current name of the meal plan
     * @param {string} newName - New desired name for the meal plan
     */
    const onRenameComplete = (oldName, newName) => {
        const stored = localStorage.getItem("MealPlans");
        const plans = stored ? JSON.parse(stored) : {};

        // Validate that old plan exists and new name doesn't already exist
        if (!plans[oldName] || plans[newName]) {
            return;
        }

        // Create new plan entry with updated name
        plans[newName] = {...plans[oldName], name: newName}
        
        // Remove the old plan entry
        delete plans[oldName]

        // Save updated plans to localStorage
        localStorage.setItem("MealPlans", JSON.stringify(plans));
    
        // Update component state with new data
        setMealPlans(Object.values(plans))
        
        // Close the options menu
        setShowOptions(null)
    }

    /**
     * Handles meal plan deletion functionality
     * Removes the specified meal plan from localStorage and updates the UI
     * Includes validation to ensure the plan exists before deletion
     * 
     * @param {string} name - Name of the meal plan to delete
     */
    const onDelete = (name) => {
        const stored = localStorage.getItem("MealPlans")
        const plans = stored ? JSON.parse(stored) : {}

        // Validate that the plan exists before attempting deletion
        if (!plans[name]) {
            return;
        }

        // Remove the meal plan from the plans object
        delete plans[name]

        // Save updated plans to localStorage
        localStorage.setItem("MealPlans", JSON.stringify(plans))

        // Update component state with new data
        setMealPlans(Object.values(plans))

        // Close warning modal and options menu
        setWarn(null);
        setShowOptions(null);
    }

    return (
        <div>
            {/* Page title */}
            <h1 className={styles.title}>Your Meal Plans</h1>

            <div className={styles.container}>
                {/* Conditional rendering based on whether meal plans exist */}
                {mealPlans.length === 0 ? (
                    // Empty state message when no meal plans exist
                    <p className={styles.p}>
                        Nothing here so far! Create a new meal plan
                    </p>
                ) : (
                    // Meal plans list when plans exist
                    mealPlans
                        .filter((plan) => plan && plan.name) // Filter out invalid plans
                        .map((plan, index) => (
                            <div key={plan.name} className={styles.wrapper}>
                                {/* Individual meal plan container */}
                                <div className={styles.mealplancontainer}>
                                    {/* Clickable link to meal plan overview page */}
                                    <Link 
                                        state={{mealPlanName: plan.name}} 
                                        className={styles.mealplan} 
                                        key={index} 
                                        to={`/meal-plan/${encodeURIComponent(plan.name)}`}
                                    >
                                        <span className={styles.text}>{plan.name}</span>
                                    </Link>
                <div className={styles.container}>
                    {/* Conditional rendering based on whether meal plans exist */}
                    {mealPlans.length === 0 ? (
                        // Empty state message when no meal plans exist
                        <p className={styles.p}>
                            Nothing here so far! Create a new meal plan
                        </p>
                    ) : (
                        // Meal plans list when plans exist
                        mealPlans
                            .filter((plan) => plan && plan.name) // Filter out invalid plans
                            .map((plan, index) => (
                                <div key={plan.name} className={styles.wrapper}>
                                    {/* Individual meal plan container */}
                                    <div className={styles.mealplancontainer}>
                                        {/* Clickable link to meal plan overview page */}
                                        <Link 
                                            state={{mealPlanName: plan.name}} 
                                            className={styles.mealplan} 
                                            key={index} 
                                            to={`/meal-plan/${encodeURIComponent(plan.name)}`}
                                        >
                                            <span className={styles.text}>{plan.name}</span>
                                        </Link>

                                        {/* Options dropdown menu trigger */}
                                        <div className={styles.dropdown}>
                                            <button 
                                                className={styles.dotsButton} 
                                                onClick={() => setShowOptions(
                                                    showOptions === plan.name ? null : plan.name
                                                )}
                                            >
                                                <img className={styles.dots} src={dots} alt="3 dots"/>
                                            </button>
                                        </div>
                                    </div>
                                    
                                    {/* Conditional options menu when activated */}
                                    {showOptions === plan.name && (
                                        <div key={plan.name} className={styles.options}>
                                            {/* Rename meal plan option */}
                                            <Rename 
                                                className={styles.optionButton} 
                                                name={plan.name} 
                                                onRenameComplete={onRenameComplete} 
                                                onCancel={() => setShowOptions(null)}
                                            />
                                            
                                            {/* Delete meal plan option */}
                                            <button className={styles.optionButton}>
                                                <div 
                                                    className={styles.deleteButton} 
                                                    onClick={() => {
                                                        setWarn(plan.name); 
                                                        setShowOptions(null)
                                                    }}
                                                >
                                                    <span>Delete Meal Plan</span>
                                                    <img 
                                                        className={styles.trash} 
                                                        src={trash} 
                                                        alt="trash button"
                                                    />
                                                </div>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))
                    )}
                        
                    {/* Manual meal plan creation section */}
                    <div className={styles.createplancontainer}>
                        <button 
                            className={styles.createplan} 
                            type="button" 
                            onClick={() => setShow(true)}
                        > 
                            <span>Create a Meal Plan</span> 
                            <img className={styles.plus} src={plusSign} alt="plus sign"/>
                        </button>
                        
                        {/* CreateMealPlan modal component */}
                        <CreateMealPlan 
                            trigger={show} 
                            onClose={() => setShow(false)} 
                            onDone={(name) => {
                                // When meal plan creation is complete:
                                // 1. Close the modal
                                setShow(false); 
                                // 2. Navigate to the newly created meal plan
                                navigate(`/meal-plan/${encodeURIComponent(name)}`);
                            }}
                        />    
                    </div>

                    {/* AI-powered meal plan generation section */}
                    <div className={styles.MealGeneratorContainer}>
                        <MealGenerator />
                    </div>
                </div>
            </div>

            {/* Deletion confirmation modal */}
            {warn && (
                <>
                    {/* Modal overlay background */}
                    <div className={styles.overlay}></div>
                    
                    {/* Confirmation dialog */}
                    <div className={styles.warnWrapper}>
                        <h1 className={styles.warn}>
                            Are you sure you want delete {warn}?
                        </h1>
                        
                        {/* Confirmation buttons */}
                        <div className={styles.warnButtonContainer}>
                            {/* Confirm deletion button */}
                            <Button 
                                text="Yes" 
                                bvariant="darkGreen" 
                                className={styles.warnButton} 
                                onClick={() => onDelete(warn)}
                            />
                            
                            {/* Cancel deletion button */}
                            <Button 
                                text="No" 
                                bvariant="darkGreen" 
                                className={styles.warnButton} 
                                onClick={() => {
                                    setWarn(null); 
                                    setShowOptions(null)
                                }}
                            />
                        </div>
                    </div>
                </>
            )}
            
            {/* Footer section */}
            <div className={styles.footer}>
                <Footer beigeBG={true} />
            </div>
        </div>
    )
}