import React, {useState} from "react";
import styles from "../styles/RenameMealPlan.module.css"
import Button from "./Button";

export default function Rename({name, onRenameComplete, onCancel}) {
    const [newName, setnewName] = useState("");
    const [show, setShow] = useState(null);
    const [duplicate, setDuplicate] = useState(null)

    const handleInputChange = (e) => {
        setnewName(e.target.value);
        if (duplicate) setDuplicate(false)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const allMealPlansJSON = localStorage.getItem("MealPlans")
        const allMealPlans = allMealPlansJSON ? JSON.parse(allMealPlansJSON) : {};

        const trimmedName = newName.trim();

        if (allMealPlans[trimmedName]) {
            setDuplicate(true);
            return;
        }
        if (trimmedName.trim() && trimmedName !== name) {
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
            <button className={styles.button} onClick={()=>setShow(true)}>Rename Meal Plan</button>
            {show && (
                <>
                    <div className={styles.overlay} onClick={()=> setDuplicate(false)}></div>
                    <div className={styles.renameContainer}>
                        <h1 className={styles.title}>Rename Your Meal Plan</h1>
                        {duplicate && (
                            <DuplicateWarning onClose={() => setDuplicate(false)}/>
                        )}
                        <form onSubmit={handleSubmit}>
                            <input className={styles.input} placeholder="Enter a new name" value={newName} onChange={handleInputChange}/>
                            <div className={styles.button2Container}>
                                <Button text="Rename" bvariant="darkGreen" className={styles.warnButton} type="submit"/>
                                <Button text="Cancel" bvariant="darkGreen" className={styles.warnButton} onClick={(name) => onCancel()}/>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    )
}