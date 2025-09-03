import styles from "../styles/MealPlanOverview.module.css"
import { useParams } from "react-router-dom"
import Footer from '../components/Footer.jsx'
import React, { useState } from "react";
import MealSection from "../components/MealSection";
import NutritionPieChart from "../components/PieChart";
import ChatBot from "../components/ChatBot";
import { useLocation } from "react-router-dom";

/**
 * MealPlanOverview Component
 * 
 * A comprehensive meal plan management interface that displays a weekly meal plan.
 * Features day selection, meal sections for each meal type, and nutritional visualization.
 * Integrates meal management components with data visualization for complete meal planning.
 * Handles URL parameters and state to display the correct meal plan data.
 * 
 * @returns {JSX.Element} The complete meal plan overview interface
 */
const MealPlanOverview = () => {
  // State to track the currently selected day of the week
  const [selectedDay, setSelectedDay] = useState("Sunday");

  /**
   * Array of days of the week for consistent ordering and iteration
   * Used to generate day selector buttons and ensure proper data structure
   */
  const daysOfWeek = [
    "Sunday",
    "Monday", 
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // Extract meal plan name from URL parameters
  const { name } = useParams();
  
  // Get additional state from navigation (if passed via Link state)
  const location = useLocation();
  
  // Use meal plan name from navigation state or fall back to URL parameter
  const mealPlanName = location.state?.mealPlanName || name;

  return (
    <div className={styles.container}>
      {/* Page title displaying the meal plan name */}
      <h1 className={styles.title}>{mealPlanName}</h1>
      
      {/* Day selector navigation bar */}
      <div className={styles.daySelector}>
        {daysOfWeek.map((day) => (
          <button
            key={day}
            className={`${styles.dayButton} ${
              selectedDay === day ? styles.activeDay : ""
            }`}
            onClick={() => setSelectedDay(day)}
          >
            {day.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main content area with meal sections and nutrition chart */}
      <div className={styles.mainContent}>
        {/* Left panel: Meal sections for each meal type */}
        <div className={styles.leftPanel}>
          {/* Breakfast meal section */}
          <MealSection 
            type="Breakfast" 
            selectedDay={selectedDay} 
            mealPlanName={mealPlanName} 
          />
          
          {/* Lunch meal section */}
          <MealSection 
            type="Lunch" 
            selectedDay={selectedDay} 
            mealPlanName={mealPlanName} 
          />
          
          {/* Dinner meal section */}
          <MealSection 
            type="Dinner" 
            selectedDay={selectedDay} 
            mealPlanName={mealPlanName} 
          />
          
          {/* Snack meal section */}
          <MealSection 
            type="Snack" 
            selectedDay={selectedDay} 
            mealPlanName={mealPlanName} 
          />
        </div>

        {/* Right panel: Nutrition visualization pie chart */}
        <NutritionPieChart 
          selectedDay={selectedDay} 
          mealPlanName={mealPlanName} 
        />
      </div>

      {/* Footer section */}
      <div className={styles.footer}>
        <Footer beigeBG={true} />
      </div>
      <ChatBot mealPlan={mealPlanName}/>
    </div>
  );
};

export default MealPlanOverview;