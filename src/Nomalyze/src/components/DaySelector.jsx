import React, { useState, useEffect } from "react";
import styles from "../styles/DaySelector.module.css";
import AddFoodMenu from "./AddFoodMenu";
import AddFoodForm from "./AddFoodForm";

/**
 * DaySelector Component
 * 
 * A component that displays and manages meals for a specific day of the week.
 * Shows all meal types (Breakfast, Lunch, Dinner, Snack) with their food items.
 * Supports adding and removing food items, with real-time updates from localStorage.
 * 
 * @param {Object} props - Component props
 * @param {string} props.mealPlanName - Name of the meal plan being managed
 * @param {string} props.day - Day of the week (e.g., "Monday", "Tuesday")
 * @param {boolean} props.isSelected - Whether this day is currently selected/active
 * @param {Function} props.onDaySelect - Callback function when day is selected
 * 
 * @returns {JSX.Element} The DaySelector component
 */
const DaySelector = ({ mealPlanName, day, isSelected, onDaySelect }) => {
  /**
   * State to store meals for each meal type
   * Structure: { Breakfast: [], Lunch: [], Dinner: [], Snack: [] }
   */
  const [meals, setMeals] = useState({
    Breakfast: [],
    Lunch: [],
    Dinner: [],
    Snack: []
  });
  
  // State to control AddFoodMenu visibility
  const [showAddFoodMenu, setShowAddFoodMenu] = useState(false);
  
  // State to track which meal type is selected for adding food
  const [selectedMealType, setSelectedMealType] = useState("");

  /**
   * Effect hook to load meals from localStorage and listen for updates
   * Reloads meal data when day, meal plan, or meal plan updates occur
   */
  useEffect(() => {
    /**
     * Loads meal data from localStorage for the current day and meal plan
     * Updates the meals state with fresh data from storage
     */
    const loadMeals = () => {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
      // Get data for the specific day
      const dayData = allmealPlans[mealPlanName][day];
      
      // Initialize empty meals structure
      const newMeals = {
        Breakfast: [],
        Lunch: [],
        Dinner: [],
        Snack: []
      };

      // Populate meals from localStorage if data exists
      if (dayData) {
        ['Breakfast', 'Lunch', 'Dinner', 'Snack'].forEach(mealType => {
          if (dayData[mealType] && dayData[mealType].items) {
            newMeals[mealType] = dayData[mealType].items;
          }
        });
      }

      setMeals(newMeals);
    };

    // Initial load
    loadMeals();

    /**
     * Event handler for meal plan updates
     * Reloads meal data when changes occur elsewhere in the app
     */
    const handleMealPlanUpdate = () => {
      loadMeals();
    };

    // Listen for custom meal plan update events
    window.addEventListener('mealPlanUpdated', handleMealPlanUpdate);
    
    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('mealPlanUpdated', handleMealPlanUpdate);
    };
  }, [day, mealPlanName]); // Re-run when day or meal plan changes

  /**
   * Handles click on add button for a specific meal type
   * Opens the AddFoodMenu with the selected meal type
   * 
   * @param {string} mealType - The meal type to add food to
   */
  const handleAddClick = (mealType) => {
    setSelectedMealType(mealType);
    setShowAddFoodMenu(true);
  };

  /**
   * Removes a food item from a specific meal type
   * Updates localStorage and triggers update events
   * 
   * @param {string} mealType - The meal type to remove from
   * @param {number} indexToRemove - Index of the item to remove
   */
  const handleRemoveItem = (mealType, indexToRemove) => {
    const allmealPlansJSON = localStorage.getItem("MealPlans");
    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

    // Check if the meal plan structure exists
    if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][day][mealType] && allmealPlans[mealPlanName][day][mealType].items) {
      // Filter out the item at the specified index
      allmealPlans[mealPlanName][day][mealType].items = allmealPlans[mealPlanName][day][mealType].items.filter((_, index) => index !== indexToRemove);
      
      // Save changes to localStorage
      localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
      
      // Dispatch custom event to notify other components of the update
      window.dispatchEvent(new CustomEvent('mealPlanUpdated'));
    }
  };

  return (
    <>
      <div className={`${styles.daySelector} ${isSelected ? styles.selected : ''}`}>
        {/* Day header - clickable to select this day */}
        <div 
          className={styles.dayHeader}
          onClick={() => onDaySelect(day)}
        >
          {day.toUpperCase()}
        </div>

        {/* Render each meal type section */}
        {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(mealType => (
          <div key={mealType} className={styles.mealSection}>
            {/* Meal header with title and add button */}
            <div className={styles.mealHeader}>
              <span className={styles.mealTitle}>{mealType}</span>
              <button 
                className={styles.addButton} 
                onClick={() => handleAddClick(mealType)}
              >
                +
              </button>
            </div>
            
            {/* List of food items for this meal type */}
            <div className={styles.foodList}>
              {meals[mealType].map((item, index) => (
                <div key={index} className={styles.foodItem}>
                  {/* Food item information */}
                  <div className={styles.foodInfo}>
                    <span className={styles.foodName}>{item.product_name}</span>
                    {/* Show amount if it exists and is not "0g" */}
                    {item.amount && item.amount !== "0g" && (
                      <span className={styles.foodAmount}>({item.amount})</span>
                    )}
                  </div>
                  
                  {/* Remove button for each food item */}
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

      {/* AddFoodMenu modal for adding new food items */}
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