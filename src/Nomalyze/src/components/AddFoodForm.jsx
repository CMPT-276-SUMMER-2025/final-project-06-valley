import React, {useState} from "react";
import { calculateCalories, calculateFat, calculateCarohydrates, calculateProtein, calculateSodium, calculateSugar} from "./mealPlanUtil";
import styles from "../styles/AddFoodForm.module.css"
import Button from "../components/Button"
import exitButton from "../assets/AddFoodMenu/exit.png"

export default function AddFoodForm({foodItem, mealPlanName, onAdded, onClose}) {
    const [amount, setAmount] = useState("");
    const [mealType, setMealType] = useState("")
    const calories = calculateCalories(foodItem.nutriments, parseFloat(amount) || 0)
    const fat = calculateFat(foodItem.nutriments, parseFloat(amount) || 0)
    const protein = calculateProtein(foodItem.nutriments, parseFloat(amount) || 0)
    const sodium = calculateSodium(foodItem.nutriments, parseFloat(amount) || 0)
    const sugar = calculateSugar(foodItem.nutriments, parseFloat(amount) || 0)
    const carbs = calculateCarohydrates(foodItem.nutriments, parseFloat(amount) || 0)

    function handleAdd() {

        console.assert("mealplananme:", mealPlanName)

        if (!mealPlanName) {
            alert("Error: Meal plan name is not set!");
            return;
        };

        if (!amount || parseFloat(amount) <= 0) {
            alert("Enter a value over 0");
            return;
        };

        if (!mealType) {
            alert("Please select a meal type")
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
    
        const allmealPlansJSON = localStorage.getItem("MealPlans");
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
        
        // Use the mealPlanName directly (it already contains day_mealtype format)
        if (!allmealPlans[mealPlanName]) {
            allmealPlans[mealPlanName] = { name: mealPlanName};
        }

        if (!allmealPlans[mealPlanName][mealType]) {
            allmealPlans[mealPlanName][mealType] = {items: []};
        }

        allmealPlans[mealPlanName][mealType].items.push(newFood);

        localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));

        // Dispatch custom event to notify MealSection components
        window.dispatchEvent(new CustomEvent('mealPlanUpdated'));

        if (onAdded) {
            onAdded(newFood) 
        }

        if (onClose) {
            onClose()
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
            <select className={styles.mealType} value={mealType} onChange={(e) => setMealType(e.target.value)}>
                <option value="">--Select Meal Type--</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
            </select>
            <Button text="Add to Meal" bvarient="darkerGreen" tvariant="textStyle1" onClick={handleAdd}/>
        </div>
    )
}