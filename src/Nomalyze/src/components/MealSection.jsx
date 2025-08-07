import React, { useState, useEffect } from "react";
import styles from "../styles/MealSection.module.css";
import AddFoodMenu from "./AddFoodMenu";

/**
 * MealSection Component
 * 
 * A comprehensive component for displaying and managing a specific meal type (Breakfast, Lunch, etc.).
 * Features expandable/collapsible food lists, detailed nutrition information, and food item management.
 * Integrates with localStorage for persistent data and provides real-time updates across components.
 * 
 * @param {Object} props - Component props
 * @param {string} props.type - The meal type ("Breakfast", "Lunch", "Dinner", "Snack")
 * @param {string} [props.selectedDay="Sunday"] - The currently selected day of the week
 * @param {string} props.mealPlanName - Name of the meal plan being managed
 * 
 * @returns {JSX.Element} The MealSection component with food list and controls
 */
const MealSection = ({ type, selectedDay = "Sunday", mealPlanName }) => {
  
  // State to control section expansion (open/closed)
  const [expanded, setExpanded] = useState(true);
  
  // State to store food items for this meal section
  const [items, setItems] = useState([]);
  
  // State to control AddFoodMenu modal visibility
  const [showAddFoodMenu, setShowAddFoodMenu] = useState(false);
  
  // State to track which individual food items have expanded nutrition details
  const [expandedItems, setExpandedItems] = useState({});

  /**
   * Effect hook to load meal items from localStorage
   * Monitors changes in meal plan, day, and meal type to refresh data
   */
  useEffect(() => {
    const allmealPlansJSON = localStorage.getItem("MealPlans");
    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
    
    // Navigate to the specific meal data using the component props
    if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) {
      setItems(allmealPlans[mealPlanName][selectedDay][type].items);
    } else {
      // Set empty array if no data exists
      setItems([]);
    }
  }, [mealPlanName, selectedDay, type]);

  /**
   * Effect hook to listen for localStorage changes and meal plan updates
   * Ensures component stays synchronized when data changes in other parts of the app
   */
  useEffect(() => {
    /**
     * Handles storage and custom meal plan update events
     * Reloads item data when changes are detected
     */
    const handleStorageChange = () => {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
      // Safely navigate the nested object structure
      if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) {
        setItems(allmealPlans[mealPlanName][selectedDay][type].items);
      } else {
        setItems([]);
      }
    };

    // Listen for both native storage events and custom meal plan updates
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('mealPlanUpdated', handleStorageChange);

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('mealPlanUpdated', handleStorageChange);
    };
  }, [mealPlanName, selectedDay, type]);

  /**
   * Handles the add food button click
   * Opens the AddFoodMenu modal for this meal section
   */
  const handleAddClick = () => {
    setShowAddFoodMenu(true);
  };

  /**
   * Removes a specific food item from the meal section
   * Updates localStorage and triggers custom events to notify other components
   * 
   * @param {number} indexToRemove - Index of the item to remove from the items array
   */
  const handleRemoveItem = (indexToRemove) => {
    const allmealPlansJSON = localStorage.getItem("MealPlans");
    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

    // Verify the meal plan structure exists before attempting to modify
    if (allmealPlans[mealPlanName] && allmealPlans[mealPlanName][selectedDay] && allmealPlans[mealPlanName][selectedDay][type] && allmealPlans[mealPlanName][selectedDay][type].items) {
      // Filter out the item at the specified index
      allmealPlans[mealPlanName][selectedDay][type].items = allmealPlans[mealPlanName][selectedDay][type].items.filter((_, index) => index !== indexToRemove);
      
      // Persist changes to localStorage
      localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));
      
      // Update local state for immediate UI feedback
      setItems(allmealPlans[mealPlanName][selectedDay][type].items);
      
      // Notify other components of the change
      window.dispatchEvent(new CustomEvent('mealPlanUpdated'));
    }
  };

  /**
   * Closes the AddFoodMenu modal
   */
  const handleCloseAddFoodMenu = () => {
    setShowAddFoodMenu(false);
  };

  /**
   * Toggles the expanded state of a specific food item's nutrition details
   * 
   * @param {number} index - Index of the food item to toggle
   */
  const toggleItemExpansion = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <>
      <div className={styles.mealSection}>
        {/* Meal section header with title and add button */}
        <div className={styles.mealHeader}>
          <span className={styles.mealTitle}>{type}</span>
          <button className={styles.addButton} onClick={handleAddClick}>
            +
          </button>
        </div>

        {/* Conditionally rendered food list when section is expanded */}
        {expanded && items.length > 0 && (
          <div className={styles.foodList}>
            {items.map((item, i) => (
              <div key={i} className={styles.foodItem}>
                {/* Clickable food item header */}
                <div 
                  className={styles.foodHeader}
                  onClick={() => toggleItemExpansion(i)}
                >
                  <div className={styles.foodInfo}>
                    {/* Food name display */}
                    <span className={styles.foodName}>{item.product_name || item}</span>
                    
                    {/* Amount display (only if exists and not "0g") */}
                    {item.amount && item.amount !== "0g" && (
                      <span className={styles.foodAmount}>({item.amount})</span>
                    )}
                  </div>
                  
                  <div className={styles.foodHeaderRight}>
                    {/* Remove button with event propagation prevention */}
                    <button 
                      className={styles.removeButton}
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent triggering item expansion
                        handleRemoveItem(i);
                      }}
                      title="Remove item"
                    >
                      ×
                    </button>
                    
                    {/* Dropdown arrow for items with nutritional data */}
                    {item.amount && item.amount !== "0g" && (
                      <span className={styles.dropdownArrow}>
                        {expandedItems[i] ? "▲" : "▼"}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Expandable nutrition information section */}
                {expandedItems[i] && item.amount && item.amount !== "0g" && (
                  <div className={styles.nutritionSection}>
                    {/* Amount display row */}
                    <div className={styles.amountRow}>
                      <span className={styles.amountLabel}>Amount</span>
                      <span className={styles.amountValue}>{item.amount}</span>
                    </div>
                    
                    {/* Nutrition facts grid layout */}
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

        {/* Section collapse/expand toggle */}
        <div className={styles.dropdownToggle} onClick={() => setExpanded(!expanded)}>
          {expanded ? "▲" : "▼"}
        </div>
      </div>

      {/* AddFoodMenu modal with sliding animation */}
      <AddFoodMenu 
        mealPlanName={mealPlanName}
        isOpen={showAddFoodMenu}
        day={selectedDay}
        onClose={handleCloseAddFoodMenu}
        onAdded={handleCloseAddFoodMenu}
        mealType={type}
      />
    </>
  );
};

export default MealSection;