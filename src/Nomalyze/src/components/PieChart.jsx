import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import styles from "../styles/PieChart.module.css";

/**
 * NutritionPieChart Component
 * 
 * A data visualization component that displays macronutrient distribution using a pie chart.
 * Calculates and displays protein, carbohydrates, and fats from meal plan data.
 * Features responsive design, custom tooltips, and real-time updates from localStorage.
 * 
 * @param {Object} props - Component props
 * @param {string} props.selectedDay - The currently selected day to analyze
 * @param {string} props.mealPlanName - Name of the meal plan to visualize
 * 
 * @returns {JSX.Element} The pie chart component with legend and nutrition breakdown
 */
const NutritionPieChart = ({ selectedDay, mealPlanName }) => {
  // State to store calculated macronutrient totals
  const [macroData, setMacroData] = useState({ protein: 0, carbs: 0, fats: 0 });

  /**
   * Helper function to round numbers to two decimal places
   * Ensures consistent precision for nutritional data display
   * 
   * @param {number} num - The number to round
   * @returns {number} Number rounded to 2 decimal places
   */
  const roundToTwo = (num) => Math.round(num * 100) / 100;

  /**
   * Effect hook to calculate macronutrients from meal plan data
   * Monitors changes in selectedDay and mealPlanName to recalculate totals
   */
  useEffect(() => {
    /**
     * Calculates total macronutrients for the selected day
     * Iterates through all meals and food items to sum nutritional values
     */
    const calculateMacros = () => {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
      // Get data for the specific day and meal plan
      const dayData = allmealPlans[mealPlanName]?.[selectedDay];
      
      // Initialize accumulator variables for macronutrients
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFats = 0;

      if (dayData) {
        // Loop through all meal types for the day
        ['Breakfast', 'Lunch', 'Dinner', 'Snack'].forEach(mealType => {
          if (dayData[mealType] && dayData[mealType].items) {
            // Sum up nutrients from all food items in each meal
            dayData[mealType].items.forEach(item => {
              totalProtein += item.protein || 0;
              totalCarbs += item.carbs || 0;
              totalFats += item.fat || 0;
            });
          }
        });
      }

      // Update state with rounded totals to avoid floating point precision errors
      setMacroData({
        protein: roundToTwo(totalProtein),
        carbs: roundToTwo(totalCarbs),
        fats: roundToTwo(totalFats)
      });
    };

    // Initial calculation
    calculateMacros();

    /**
     * Event handler for meal plan updates
     * Recalculates macros when meal data changes elsewhere in the app
     */
    const handleMealPlanUpdate = () => {
      calculateMacros();
    };

    // Listen for custom meal plan update events
    window.addEventListener('mealPlanUpdated', handleMealPlanUpdate);
    
    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('mealPlanUpdated', handleMealPlanUpdate);
    };
  }, [selectedDay, mealPlanName]);

  // Check if there's any nutritional data to display
  const hasData = macroData.protein + macroData.carbs + macroData.fats > 0;

  /**
   * Data structure for the pie chart
   * Uses actual data when available, placeholder data when empty
   */
  const pieData = hasData
    ? [
        { name: "Protein", value: macroData.protein },
        { name: "Carbohydrates", value: macroData.carbs },
        { name: "Fats", value: macroData.fats },
      ]
    : [
        // Placeholder data to show chart structure when no real data exists
        { name: "Protein", value: 1 },
        { name: "Carbohydrates", value: 1 },
        { name: "Fats", value: 1 },
      ];

  /**
   * Color scheme for pie chart segments
   * Normal colors when data exists, greyed-out when no data
   */
  const COLORS = hasData
    ? ["#54E8AC", "#4FC3F7", "#E6FF93"] // Vibrant colors for actual data
    : ["#ccc", "#bbb", "#aaa"];         // Muted colors for placeholder

  /**
   * Custom Tooltip Component
   * 
   * Displays formatted nutrition information on hover
   * Only shows tooltips when real data is available
   * 
   * @param {Object} props - Tooltip props from Recharts
   * @param {boolean} props.active - Whether tooltip is currently active
   * @param {Array} props.payload - Data for the hovered segment
   * 
   * @returns {JSX.Element|null} Formatted tooltip or null
   */
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length && hasData) {
      const data = payload[0];
      return (
        <div style={{
          backgroundColor: '#fff',
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          <p style={{ margin: 0, color: '#333' }}>
            {`${data.name}: ${roundToTwo(data.value)}g`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={styles.rightPanel}>
      <div className={styles.chartLayout}>
        {/* Left side: Chart title and legend */}
        <div className={styles.leftChartInfo}>
          <h3 className={styles.chartTitle}>
            Your Macronutrients Overview
          </h3>
          
          {/* Custom legend with color indicators and values */}
          <div className={styles.customLegend}>
            <div className={styles.legendItem}>
              <span
                className={styles.colorBox}
                style={{ backgroundColor: "#54E8AC" }}
              ></span>
              <span>Protein ({macroData.protein}g)</span>
            </div>
            <div className={styles.legendItem}>
              <span
                className={styles.colorBox}
                style={{ backgroundColor: "#4FC3F7" }}
              ></span>
              <span>Carbohydrates ({macroData.carbs}g)</span>
            </div>
            <div className={styles.legendItem}>
              <span
                className={styles.colorBox}
                style={{ backgroundColor: "#E6FF93" }}
              ></span>
              <span>Fats ({macroData.fats}g)</span>
            </div>
          </div>
        </div>

        {/* Right side: Actual pie chart visualization */}
        <div className={styles.chartWrapper}>
          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"           // Center horizontally
              cy="50%"           // Center vertically
              outerRadius={90}   // Chart size
              // Show labels only when real data exists
              label={hasData ? (entry) => `${roundToTwo(entry.value)}` : false}
            >
              {/* Render colored segments for each data point */}
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            {/* Custom tooltip for hover interactions */}
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default NutritionPieChart;