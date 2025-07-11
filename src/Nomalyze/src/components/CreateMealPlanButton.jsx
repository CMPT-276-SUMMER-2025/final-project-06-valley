import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css"

//pop up for naming the meal plan 
export default function CreateMealPlan(props) {
    if (!props.trigger) return null;
    
    return (
        <div className={styles.popupoverlay}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
            </div>
        </div>
    )
}