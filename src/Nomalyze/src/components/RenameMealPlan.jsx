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

    /**
     * Handles input change for the new meal plan name
     * Updates the newName state as user types in the input field
     * 
     * @param {Event} e - Input change event
     */
    const handleInputChange = (e) => setnewName(e.target.value);

    /**
     * Handles form submission for renaming the meal plan
     * Validates that the new name is different and not empty before proceeding
     * Calls the parent's onRenameComplete callback with old and new names
     */
    const handleSubmit = () => {
        // Check if new name is valid (not empty and different from current)
        if (newName.trim() && newName !== name) {
            onRenameComplete(name, newName.trim())
        }
    }

    function DuplicateWarning({ onClose }) {
        React.useEffect(() => {
            const timer = setTimeout(() => {
            onClose();
            }, 2000); // hides after 3 seconds

            return () => clearTimeout(timer);
        }, [onClose]);

        return (
            <div className={styles.duplicateContainer}>
            <h1 className={styles.warn}>This name is already in use! Please try another name</h1>
            </div>
        );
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
                    <div className={styles.renameContainer}>
                        <h1 className={styles.title}>Rename Your Meal Plan</h1>
                        
                        <form>
                            {/* Input field for new meal plan name */}
                            <input 
                                className={styles.input} 
                                placeholder="Enter a new name" 
                                value={newName} 
                                onChange={handleInputChange}
                            />
                            
                            {/* Action buttons container */}
                            <div className={styles.button2Container}>
                                {/* Confirm rename button */}
                                <Button 
                                    text="Rename" 
                                    bvariant="darkGreen" 
                                    className={styles.warnButton} 
                                    onClick={handleSubmit}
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