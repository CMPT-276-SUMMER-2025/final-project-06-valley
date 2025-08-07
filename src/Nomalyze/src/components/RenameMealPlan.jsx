import React, {useState} from "react";
import styles from "../styles/RenameMealPlan.module.css"
import Button from "./Button";

/**
 * Rename Component
 * 
 * A modal component for renaming existing meal plans.
 * Provides input validation and integrates with parent components for meal plan management.
 * Features a two-step process: button trigger and modal form submission.
 * 
 * @param {Object} props - Component props
 * @param {string} props.name - Current name of the meal plan to be renamed
 * @param {Function} props.onRenameComplete - Callback function called when rename is successful
 * @param {Function} props.onCancel - Callback function called when user cancels the operation
 * 
 * @returns {JSX.Element} The Rename component with trigger button and modal form
 */
export default function Rename({name, onRenameComplete, onCancel}) {
    // State to store the new name input by the user
    const [newName, setnewName] = useState("");
    
    // State to control modal visibility
    const [show, setShow] = useState(null)

    // State for showing duplicate name warning
    const [duplicate, setDuplicate] = useState(null)

    /**
     * Handles input change for the new meal plan name
     * Updates the newName state as user types in the input field
     * 
     * @param {Event} e - Input change event
     */
    const handleInputChange = (e) => setnewName(e.target.value);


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
     * Handles form submission for renaming the meal plan
     * Validates that the new name is different and not empty before proceeding
     * Calls the parent's onRenameComplete callback with old and new names
     */
    const handleSubmit = (e) => {
        // Prevent default form submission behavior
        e.preventDefault();

        const allmealPlansJSON = localStorage.getItem("MealPlans")
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {}
        
        const trimmedName = newName.trim()

        // Check if meal plan name already exists
        if (allmealPlans[trimmedName]) {
            setDuplicate(true);
            return;
        } else { //complete rename if the name is unique
            onRenameComplete(name, trimmedName)
        }

    }

    return (
        <div className={styles.wrapper}>
            {/* Trigger button to show the rename modal */}
            <button className={styles.button} onClick={()=>setShow(true)}>
                Rename Meal Plan
            </button>
            
            {/* Conditional rendering of the rename modal */}
            {show && (
                <>
                    {/* Modal overlay background */}
                    <div className={styles.overlay}></div>
                    
                    {/* Modal content container */}
                    <div className={styles.renameContainer} onClick={() => setDuplicate(false)}>
                        <h1 className={styles.title}>Rename Your Meal Plan</h1>
                        
                        <form onSubmit={handleSubmit}>
                            {/* Input field for new meal plan name */}
                            <input 
                                className={styles.input} 
                                placeholder="Enter a new name" 
                                value={newName} 
                                onChange={handleInputChange}
                            />
                                                        
                            {/* Conditionally render duplicate warning */}
                            {duplicate && (
                                <DuplicateWarning onClose={() => setDuplicate(false)}/>
                            )}
                            
                            {/* Action buttons container */}
                            <div className={styles.button2Container}>
                                {/* Confirm rename button */}
                                <Button 
                                    text="Rename" 
                                    bvariant="darkGreen" 
                                    className={styles.warnButton} 
                                    type="submit"
                                />
                                
                                {/* Cancel button */}
                                <Button 
                                    text="Cancel" 
                                    bvariant="darkGreen" 
                                    className={styles.warnButton} 
                                    onClick={(name) => onCancel()}
                                />
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    )
}