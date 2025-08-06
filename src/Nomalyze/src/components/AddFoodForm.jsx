import React, {useState} from "react";
import { calculateCalories, calculateFat, calculateCarohydrates, calculateProtein, calculateSodium, calculateSugar} from "../utils/mealPlanUtil";
import styles from "../styles/AddFoodForm.module.css"
import Button from "../components/Button"
import exitButton from "../assets/AddFoodMenu/exit.png"
import { addFoodToMealPlan } from "../utils/mealPlanUtil";


export default function AddFoodForm({foodItem, mealPlanName, day, mealType, onAdded, onClose}) {
    const [amount, setAmount] = useState("");
    const [error, setError] = useState("")

    function handleAdd() {
    try {
        const addedFood = addFoodToMealPlan({
            foodItem,
            mealPlanName,
            day,
            mealType,
            amount
        });

        if (onAdded) {
            onAdded(addedFood);
            onClose();
        }
        if (onClose) onClose();

    } catch (error) {
         setError("**Please enter a value over 0!**");
    }
}


    return (
        <div className={styles.container}>
            <div className={styles.exitContainer}>
                <button className={styles.exitButton} onClick={onClose}>
                    <img className={styles.exitImage} src={exitButton} alt="exit button"/>
                </button>
            </div>

            <h1 className={styles.title}>Add Item</h1>
            <p className={styles.productName}>{foodItem.product_name}</p>
            {error && (<p className={styles.errorText}>{error}</p>)}
            <input className={styles.input} type="number" placeholder="Enter amount in grams" value={amount} onChange={(e) => setAmount(e.target.value)}/>
            <Button text="Add to Meal" bvarient="darkerGreen" tvariant="textStyle1" onClick={handleAdd}/>
        </div>
    )
}