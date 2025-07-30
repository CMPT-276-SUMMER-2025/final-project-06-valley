import React, {useState} from "react";
import styles from "../styles/RenameMealPlan.module.css"

export default function Rename({name, onRenameComplete, onCancel}) {
    const [newName, setnewName] = useState("");
    const [show, setShow] = useState(null)

    const handleInputChange = (e) => setnewName(e.target.value);

    const handleSubmit = () => {
        if (newName.trim() && newName !== name) {
            onRenameComplete(name, newName.trim())
        }
    }

    return (
        <div className={styles.wrapper}>
            <button className={styles.button} onClick={()=>setShow(true)}>Rename Meal Plan</button>
            {show && (
                <>
                    <div className={styles.overlay}></div>
                    <div className={styles.renameContainer}>
                        <h1 className={styles.title}>Rename Your Meal Plan</h1>
                        <input className={styles.input} placeholder="Enter a new name" value={newName} onChange={handleInputChange}/>
                        <div className={styles.button2Container}>
                            <button className={styles.button2} onClick={handleSubmit}>Rename</button>
                            <button className={styles.button2} onClick = {() => onCancel()}>Cancel</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}