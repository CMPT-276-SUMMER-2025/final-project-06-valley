import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css"
import {useState} from "react"
import {Button} from "./Button.jsx"

//pop up for naming the meal plan 
export default function CreateMealPlan({trigger, onClose, onDone}) {
    
    const [name, setName] = useState('')

    if (!trigger) return null;

    const handleInputChange= (event) => {
        setName(event.target.value)
    }

    //submits the name and saves to localstorage and opens the new meal plan
    const handleSubmit = () => {
        const current = JSON.parse(localStorage.getItem("MealPlans")) || [];
        current.push({"name": name});
        localStorage.setItem("MealPlans", JSON.stringify(current));
        onDone(name);
        setName("");
    };
    
    return (
        <div className={styles.popupoverlay}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
                
                <div className={styles.inputcontainer}>
                    <input className={styles.input} placeholder="Input Meal Plan Name" type="text" value= {name} onChange={handleInputChange} />
                </div>
            
                <div className={styles.buttoncontainer}>
                    <Button text="Done" bvariant="darkGreen" tvariant="textStyle1" arrow={false} onClick={handleSubmit}/>
                    <Button text="Cancel" bvariant="darkGreen" tvariant="textStyle1" arrow={false} onClick={onClose}/>
                </div>
            </div>
        </div>
    )
}