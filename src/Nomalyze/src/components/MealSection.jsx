import React, { useState, useEffect } from "react";
import styles from "../styles/MealSection.module.css";
import AddFoodMenu from "./AddFoodMenu";

const MealSection = ({ type }) => {
  const [expanded, setExpanded] = useState(true);
  const [items, setItems] = useState([]);
  const [showAddFoodMenu, setShowAddFoodMenu] = useState(false);

  // Load items from localStorage on component mount
  useEffect(() => {
    const savedItems = localStorage.getItem(`meal_${type.toLowerCase()}`);
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, [type]);

  // Save items to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem(`meal_${type.toLowerCase()}`, JSON.stringify(items));
  }, [items, type]);

  const handleAddClick = () => {
    setShowAddFoodMenu(true);
  };

  const handleRemoveItem = (indexToRemove) => {
    setItems(prevItems => prevItems.filter((_, index) => index !== indexToRemove));
  };

  const handleCloseAddFoodMenu = () => {
    setShowAddFoodMenu(false);
  };

  const handleAddFoodItem = (foodItem) => {
    if (foodItem && foodItem.trim()) {
      setItems(prevItems => [...prevItems, foodItem.trim()]);
    }
    setShowAddFoodMenu(false);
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
                <span>{item}</span>
                <button 
                  className={styles.removeButton}
                  onClick={() => handleRemoveItem(i)}
                  title="Remove item"
                >
                  ×
                </button>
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
        mealPlanName={type}
        isOpen={showAddFoodMenu}
        onClose={handleCloseAddFoodMenu}
        onAddFood={handleAddFoodItem}
      />
    </>
  );
};

export default MealSection;