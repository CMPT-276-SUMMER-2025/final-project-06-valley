import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css"
import {useState} from "react"

//pop up for naming the meal plan 
export default function CreateMealPlan({trigger, onClose, onDone}) {
    
    const [name, setName] = useState('')

    if (!trigger) return null;

    const handleInputChange= (event) => {
        setName(event.target.value)
    }

    //submits the name and saves to localstorage and opens the new meal plan
    const handleSubmit = () => {
        const allmealPlansJSON = localStorage.getItem("MealPlans")
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {}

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

        localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
        
        onDone(name);
        setName("");
    };
    
    return (
        <div className={styles.popupoverlay}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
                
                <form>
                    <div className={styles.inputcontainer}>
                        <input className={styles.input} placeholder="Input Meal Plan Name" type="text" value= {name} onChange={handleInputChange} />
                    </div>
                    <div className={styles.buttoncontainer}>
                        <button className={styles.button} onClick={handleSubmit}>Done</button>
                        <button className={styles.button} onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )
}