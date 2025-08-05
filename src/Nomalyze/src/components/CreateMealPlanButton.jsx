import React from "react";
import styles from "../styles/CreateMealPlanButton.module.css";
import { useState } from "react";

//pop up for naming the meal plan 
export default function CreateMealPlan({ trigger, onClose, onDone }) 
{
    
    const [name, setName] = useState("");
    //if the name of a meal plan already exists
    const [duplicate, setDuplicate] = useState(null);

    if (!trigger) return null;

    const handleInputChange= (event) => 
    {
        setName(event.target.value);
    };

    function DuplicateWarning({ onClose }) 
    {
        React.useEffect(() => 
        {
            const timer = setTimeout(() => 
            {
                onClose();
            }, 3000); // hides after 3 seconds

            return () => clearTimeout(timer);
        }, [onClose]);

        return (
            <div className={styles.duplicateContainer}>
                <h1 className={styles.warn}>This name is already in use! Please try another name</h1>
            </div>
        );
    }

    //submits the name and saves to localstorage and opens the new meal plan
    const handleSubmit = (event) => 
    {
        event.preventDefault();
        const allmealPlansJSON = localStorage.getItem("MealPlans");
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

        if (allmealPlans[name]) 
        {
            setDuplicate(true);
            return;
        }

        allmealPlans[name] = {
            name: name,
            Sunday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
            Monday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
            Tuesday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
            Wednesday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
            Thursday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            }, 
            Friday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
            Saturday: {
                Breakfast: { items: [] },
                Lunch: { items:[] },
                Dinner: { items:[] },
                Snack: { items:[] },
            },
        };

        localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
        
        onDone(name);
        setName("");
        setDuplicate(false);
    };
    
    return (
        <div className={styles.popupoverlay} onClick={() => setDuplicate(false)}>
            <div className={styles.popupcontainer}>
                <h1 className={styles.header}> Create a Meal Plan</h1>
                
                <form onSubmit={handleSubmit}>
                    <div className={styles.inputcontainer}>
                        <input className={styles.input} placeholder="Input Meal Plan Name" type="text" value= {name} onChange={handleInputChange} />
                    </div>
                    <div className={styles.buttoncontainer}>
                        <button type="submit" className={styles.button}>Done</button>
                        <button className={styles.button} onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
            {duplicate && (
                <DuplicateWarning onClose={() => setDuplicate(false)}/>
            )}
        </div>
    );
}