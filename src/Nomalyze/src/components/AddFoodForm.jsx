import React, { useState } from "react";
import { calculateCalories, calculateFat, calculateCarohydrates, calculateProtein, calculateSodium, calculateSugar } from "./mealPlanUtil";
import styles from "../styles/AddFoodForm.module.css";
import Button from "../components/Button";
import exitButton from "../assets/AddFoodMenu/exit.png";
import { addFoodToMealPlan } from "./mealPlanUtil";


export default function AddFoodForm({ foodItem, mealPlanName, day, mealType, onAdded, onClose }) 
{
    const [amount, setAmount] = useState("");
    const calories = calculateCalories(foodItem.nutriments, parseFloat(amount) || 0);
    const fat = calculateFat(foodItem.nutriments, parseFloat(amount) || 0);
    const protein = calculateProtein(foodItem.nutriments, parseFloat(amount) || 0);
    const sodium = calculateSodium(foodItem.nutriments, parseFloat(amount) || 0);
    const sugar = calculateSugar(foodItem.nutriments, parseFloat(amount) || 0);
    const carbs = calculateCarohydrates(foodItem.nutriments, parseFloat(amount) || 0);    

    function handleAdd() 
    {
        try 
        {
            const addedFood = addFoodToMealPlan({
                foodItem,
                mealPlanName,
                day,
                mealType,
                amount
            });

            if (onAdded) 
            {
                onAdded(addedFood);
                onClose();
            }
            if (onClose) onClose();

        }
        catch (err) 
        {
            alert(err.message);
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
            <input className={styles.input} type="number" placeholder="Enter amount in grams" value={amount} onChange={(e) => setAmount(e.target.value)}/>
            <Button text="Add to Meal" bvarient="darkerGreen" tvariant="textStyle1" onClick={handleAdd}/>
        </div>
    );
}