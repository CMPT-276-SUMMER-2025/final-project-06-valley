import {useState} from "react";
import { calculateCalories, calculateFat, calculateCarohydrates, calculateProtein, calculateSodium, calculateSugar} from "./mealPlanUtil";
import styles from "../styles/AddFoodForm.module.css"

export default function AddFoodForm({foodItem, mealPlanName, onAdded}) {
    const [amount, setAmount] = useState("");
    const calories = calculateCalories(foodItem.nutriments, parseFloat(amount) || 0)
    const fat = calculateFat(foodItem.nutriments, parseFloat(amount) || 0)
    const protein = calculateProtein(foodItem.nutriments, parseFloat(amount) || 0)
    const sodium = calculateSodium(foodItem.nutriments, parseFloat(amount) || 0)
    const sugar = calculateSugar(foodItem.nutriments, parseFloat(amount) || 0)
    const carbs = calculateCarohydrates(foodItem.nutriments, parseFloat(amount) || 0)

    function handleAdd() {
    if (!mealPlanName) {
        alert("Error: Meal plan name is not set!");
        return;
    }

    if (!amount || parseFloat(amount) <= 0) {
        alert("Enter a value over 0");
        return;
    }

    const newFood = {
        product_name: foodItem.product_name || "Unknown",
        amount: `${amount}g`,
        calories: Math.round(calories),
        protein: Math.round(protein),
        sodium: Math.round(sodium),
        sugar: Math.round(sugar),
        carbs: Math.round(carbs),
        fat: Math.round(fat),
    };

    console.log("Meal Plan Name:", mealPlanName);

    const allmealPlansJSON = localStorage.getItem("MealPlans");
    console.log("MealPlans JSON from localStorage:", allmealPlansJSON);

    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
    console.log("Parsed MealPlans object:", allmealPlans);

    if (!allmealPlans[mealPlanName]) {
        console.log(`Creating new meal plan entry for: ${mealPlanName}`);
        allmealPlans[mealPlanName] = { name: mealPlanName, items: [] };
    }

    allmealPlans[mealPlanName].items.push(newFood);

    console.log("Updated meal plans object:", allmealPlans);

    localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
    console.log("Saved to localStorage.");

    if (onAdded) onAdded(newFood);
}


    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Add Item</h1>
            <p>{foodItem.product_name}</p>
            <input className={styles.input} type="number" placeholder="Enter amount in grams" value={amount} onChange={(e) => setAmount(e.target.value)}/>
            <button className={styles.addItem} onClick={handleAdd}>Add item</button>

        </div>
    )
}