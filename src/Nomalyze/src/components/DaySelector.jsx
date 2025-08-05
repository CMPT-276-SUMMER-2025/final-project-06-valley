import React, { useState, useEffect } from "react";
import styles from "../styles/DaySelector.module.css";
import AddFoodMenu from "./AddFoodMenu";
import AddFoodForm from "./AddFoodForm";

const DaySelector = ({ mealPlanName, day, isSelected, onDaySelect }) => 
{
    const [meals, setMeals] = useState({
        Breakfast: [],
        Lunch: [],
        Dinner: [],
        Snack: []
    });
    const [showAddFoodMenu, setShowAddFoodMenu] = useState(false);
    const [selectedMealType, setSelectedMealType] = useState("");

    // const storageKey = `${day}_MealPlan`;

    // Load meals from localStorage
    useEffect(() => 
    {
        const loadMeals = () => 
        {
            const allmealPlansJSON = localStorage.getItem("MealPlans");
            const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
            const dayData = allmealPlans[mealPlanName][day];
            const newMeals = {
                Breakfast: [],
                Lunch: [],
                Dinner: [],
                Snack: []
            };

            if (dayData) 
            {
                ["Breakfast", "Lunch", "Dinner", "Snack"].forEach(mealType => 
                {
                    if (dayData[mealType] && dayData[mealType].items) 
                    {
                        newMeals[mealType] = dayData[mealType].items;
                    }
                });
            }

            setMeals(newMeals);
        };

        loadMeals();

        // Listen for meal plan updates
        const handleMealPlanUpdate = () => 
        {
            loadMeals();
        };

        window.addEventListener("mealPlanUpdated", handleMealPlanUpdate);
    
        return () => 
        {
            window.removeEventListener("mealPlanUpdated", handleMealPlanUpdate);
        };
    }, [day, mealPlanName]);

    const handleAddClick = (mealType) => 
    {
        setSelectedMealType(mealType);
        setShowAddFoodMenu(true);
    };

    const handleRemoveItem = (mealType, indexToRemove) => 
    {
        const allmealPlansJSON = localStorage.getItem("MealPlans");
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

        if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][day][mealType] && allmealPlans[mealPlanName][day][mealType].items) 
        {
            allmealPlans[mealPlanName][day][mealType].items = allmealPlans[mealPlanName][day][mealType].items.filter((_, index) => index !== indexToRemove);
      
            localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
            window.dispatchEvent(new CustomEvent("mealPlanUpdated"));
        }
    };

    /*const handleAddFoodItem = (foodItem) => {
    if (foodItem && foodItem.trim()) {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

      if (!allmealPlans[storageKey]) {
        allmealPlans[storageKey] = { name: storageKey };
      }

      if (!allmealPlans[storageKey][selectedMealType]) {
        allmealPlans[storageKey][selectedMealType] = { items: [] };
      }

      const newFood = {
        product_name: foodItem.trim(),
        amount: "0g",
        calories: 0,
        protein: 0,
        sodium: 0,
        sugar: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
      };

      allmealPlans[storageKey][selectedMealType].items.push(newFood);
      localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
      window.dispatchEvent(new CustomEvent('mealPlanUpdated'));
    }
    setShowAddFoodMenu(false);
  };*/

    return (
        <>
            <div className={`${styles.daySelector} ${isSelected ? styles.selected : ""}`}>
                <div 
                    className={styles.dayHeader}
                    onClick={() => onDaySelect(day)}
                >
                    {day.toUpperCase()}
                </div>

                {["Breakfast", "Lunch", "Dinner", "Snack"].map(mealType => (
                    <div key={mealType} className={styles.mealSection}>
                        <div className={styles.mealHeader}>
                            <span className={styles.mealTitle}>{mealType}</span>
                            <button 
                                className={styles.addButton} 
                                onClick={() => handleAddClick(mealType)}
                            >
                +
                            </button>
                        </div>
            
                        <div className={styles.foodList}>
                            {meals[mealType].map((item, index) => (
                                <div key={index} className={styles.foodItem}>
                                    <div className={styles.foodInfo}>
                                        <span className={styles.foodName}>{item.product_name}</span>
                                        {item.amount && item.amount !== "0g" && (
                                            <span className={styles.foodAmount}>({item.amount})</span>
                                        )}
                                    </div>
                                    <button 
                                        className={styles.removeButton}
                                        onClick={() => handleRemoveItem(mealType, index)}
                                        title="Remove item"
                                    >
                    ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <AddFoodMenu 
                mealPlanName={mealPlanName}
                day={day}
                isOpen={showAddFoodMenu}
                onClose={() => setShowAddFoodMenu(false)}
                onAdded={() => setShowAddFoodMenu(false)}
            />
        </>
    );
};

export default DaySelector;