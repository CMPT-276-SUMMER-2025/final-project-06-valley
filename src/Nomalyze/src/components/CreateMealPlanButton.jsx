import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css"
import {useState} from "react"

//pop up for naming the meal plan 
export default function CreateMealPlan({trigger, onClose}) {
    if (!trigger) return null;

    const [inputValue, setInputValue] = useState('')

    const handleInputChange= (event) => {
        setInputValue(event.target.value)
    }
    
    return (
        <div className={styles.popupoverlay}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
                
                <div className={styles.inputcontainer}>
                    <input className={styles.input} placeholder="Input Meal Plan Name" type="text" value= {inputValue} onChange={handleInputChange} />
                </div>
            
                <div className={styles.buttoncontainer}>
                    <button className={styles.button}>Done</button>
                    <button className={styles.button} onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    )
}