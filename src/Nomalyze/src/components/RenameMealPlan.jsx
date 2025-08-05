import React, { useState } from "react";
import styles from "../styles/RenameMealPlan.module.css";
import Button from "./Button";

export default function Rename({ name, onRenameComplete, onCancel }) 
{
    const [newName, setnewName] = useState("");
    const [show, setShow] = useState(null);

    const handleInputChange = (e) => setnewName(e.target.value);

    const handleSubmit = () => 
    {
        if (newName.trim() && newName !== name) 
        {
            onRenameComplete(name, newName.trim());
        }
    };

    return (
        <div className={styles.wrapper}>
            <button className={styles.button} onClick={()=>setShow(true)}>Rename Meal Plan</button>
            {show && (
                <>
                    <div className={styles.overlay} />
                    <div className={styles.renameContainer}>
                        <h1 className={styles.title}>Rename Your Meal Plan</h1>
                        <form>
                            <input className={styles.input} placeholder="Enter a new name" value={newName} onChange={handleInputChange}/>
                            <div className={styles.button2Container}>
                                <Button text="Rename" bvariant="darkGreen" className={styles.warnButton} onClick={handleSubmit}/>
                                <Button text="Cancel" bvariant="darkGreen" className={styles.warnButton} onClick={(name) => onCancel()}/>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </div>
    );
}