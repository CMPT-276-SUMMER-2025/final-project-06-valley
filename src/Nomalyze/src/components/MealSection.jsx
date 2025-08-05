import React, { useState, useEffect } from "react";
import styles from "../styles/MealSection.module.css";
import AddFoodMenu from "./AddFoodMenu";

const MealSection = ({ type, selectedDay = "Sunday", mealPlanName }) => 
{
  
    const [expanded, setExpanded] = useState(true);
    const [items, setItems] = useState([]);
    const [showAddFoodMenu, setShowAddFoodMenu] = useState(false);
    const [expandedItems, setExpandedItems] = useState({}); // Track which items are expanded

    // Create a unique storage key for each day and meal type
    // const storageKey = `${selectedDay}_MealPlan`;

    // Load items from localStorage using day-specific structure
    useEffect(() => 
    {
        const allmealPlansJSON = localStorage.getItem("MealPlans");
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
    
        // Check if this day's meal plan exists and has items for this meal type
        if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) 
        {
            setItems(allmealPlans[mealPlanName][selectedDay][type].items);
        }
        else 
        {
            setItems([]);
        }
    }, [mealPlanName, selectedDay, type]);

    // Listen for localStorage changes (when AddFoodForm adds items)
    useEffect(() => 
    {
        const handleStorageChange = () => 
        {
            const allmealPlansJSON = localStorage.getItem("MealPlans");
            const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
            if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) 
            {
                setItems(allmealPlans[mealPlanName][selectedDay][type].items);
            }
            else 
            {
                setItems([]);
            }
        };

        // Listen for storage events (when localStorage is modified)
        window.addEventListener("storage", handleStorageChange);
    
        // Also listen for custom events we'll dispatch when items are added
        window.addEventListener("mealPlanUpdated", handleStorageChange);

        return () => 
        {
            window.removeEventListener("storage", handleStorageChange);
            window.removeEventListener("mealPlanUpdated", handleStorageChange);
        };
    }, [mealPlanName, type]);

    const handleAddClick = () => 
    {
        setShowAddFoodMenu(true);
    };

    const handleRemoveItem = (indexToRemove) => 
    {
        const allmealPlansJSON = localStorage.getItem("MealPlans");
        const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

        if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) 
        {
            // Remove the item at the specified index
            allmealPlans[mealPlanName][selectedDay][type].items = allmealPlans[mealPlanName][selectedDay][type].items.filter((_, index) => index !== indexToRemove);
      
            // Save back to localStorage
            localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
      
            // Update local state
            setItems(allmealPlans[mealPlanName][selectedDay][type].items);
      
            // Dispatch custom event to notify other components
            window.dispatchEvent(new CustomEvent("mealPlanUpdated"));
        }
    };

    const handleCloseAddFoodMenu = () => 
    {
        setShowAddFoodMenu(false);
    };

    /*const handleAddFoodItem = (foodItem) => {
    // This is for the simple "My Meals" button functionality
    // The actual food adding with nutrition info is handled by AddFoodForm
    if (foodItem && foodItem.trim()) {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

      // Initialize structure if it doesn't exist
      if (!allmealPlans[mealPlanName]) {
        allmealPlans[mealPlanName] = { name: storageKey };
      }

      if (!allmealPlans[mealPlanName][type]) {
        allmealPlans[mealPlanName][type] = { items: [] };
      }

      // Create a simple food object (for manually added items)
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

      allmealPlans[mealPlanName][type].items.push(newFood);
      localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
      
      // Update local state
      setItems(allmealPlans[storageKey][type].items);
      
      // Dispatch custom event to notify other components
      window.dispatchEvent(new CustomEvent('mealPlanUpdated'));
    }
    setShowAddFoodMenu(false);
  };*/

    const toggleItemExpansion = (index) => 
    {
        setExpandedItems(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    return (
        <>
            <div className={styles.mealSection}>
                {/* Header with meal title and + icon */}
                <div className={styles.mealHeader}>
                    <span className={styles.mealTitle}>{type}</span>
                    <button className={styles.addButton} onClick={handleAddClick}>
            +
                    </button>
                </div>

                {/* Expandable food list */}
                {expanded && items.length > 0 && (
                    <div className={styles.foodList}>
                        {items.map((item, i) => (
                            <div key={i} className={styles.foodItem}>
                                <div 
                                    className={styles.foodHeader}
                                    onClick={() => toggleItemExpansion(i)}
                                >
                                    <div className={styles.foodInfo}>
                                        <span className={styles.foodName}>{item.product_name || item}</span>
                                        {item.amount && item.amount !== "0g" && (
                                            <span className={styles.foodAmount}>({item.amount})</span>
                                        )}
                                    </div>
                                    <div className={styles.foodHeaderRight}>
                                        <button 
                                            className={styles.removeButton}
                                            onClick={(e) => 
                                            {
                                                e.stopPropagation();
                                                handleRemoveItem(i);
                                            }}
                                            title="Remove item"
                                        >
                      ×
                                        </button>
                                        {item.amount && item.amount !== "0g" && (
                                            <span className={styles.dropdownArrow}>
                                                {expandedItems[i] ? "▲" : "▼"}
                                            </span>
                                        )}
                                    </div>
                                </div>
                
                                {/* Collapsible nutrition info */}
                                {expandedItems[i] && item.amount && item.amount !== "0g" && (
                                    <div className={styles.nutritionSection}>
                                        <div className={styles.amountRow}>
                                            <span className={styles.amountLabel}>Amount</span>
                                            <span className={styles.amountValue}>{item.amount}</span>
                                        </div>
                                        <div className={styles.nutritionGrid}>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.calories || 0}</span>
                                                <span className={styles.nutritionLabel}>Calories</span>
                                            </div>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.carbs || 0}g</span>
                                                <span className={styles.nutritionLabel}>Carbs</span>
                                            </div>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.protein || 0}g</span>
                                                <span className={styles.nutritionLabel}>Protein</span>
                                            </div>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.fat || 0}g</span>
                                                <span className={styles.nutritionLabel}>Fat</span>
                                            </div>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.sugar || 0}g</span>
                                                <span className={styles.nutritionLabel}>Sugar</span>
                                            </div>
                                            <div className={styles.nutritionItem}>
                                                <span className={styles.nutritionValue}>{item.fiber || 0}g</span>
                                                <span className={styles.nutritionLabel}>Fiber</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Toggle caret */}
                <div className={styles.dropdownToggle} onClick={() => setExpanded(!expanded)}>
                    {expanded ? "▲" : "▼"}
                </div>
            </div>

            {/* AddFoodMenu with sliding animation */}
            <AddFoodMenu 
                mealPlanName={mealPlanName}
                isOpen={showAddFoodMenu}
                day = {selectedDay}
                onClose={handleCloseAddFoodMenu}
                onAdded={handleCloseAddFoodMenu}
                mealType={type}
            />
        </>
    );
};

export default MealSection;