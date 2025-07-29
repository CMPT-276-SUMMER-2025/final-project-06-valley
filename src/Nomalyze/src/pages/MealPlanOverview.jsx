import styles from "../styles/MealPlanOverview.module.css";
import { useParams } from "react-router-dom";
import React, { useState } from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import AddFoodMenu from "../components/AddFoodMenu"; // adjust path if needed

const MealPlanOverview = () => {
  const [selectedDay, setSelectedDay] = useState("Sunday");

  // Empty initial data (Get from API later)
  const mealData = {
    Sunday: {
      macros: { protein: 80, carbs: 120, fats: 50 },
      meals: [
        { type: "Breakfast", item: "Yogurt & Berries" },
        { type: "Lunch", item: "Pasta with Chicken" },
        { type: "Dinner", item: "Grilled Salmon" },
      ],
    },
    Monday: {
      macros: { protein: 60, carbs: 150, fats: 30 },
      meals: [
        { type: "Breakfast", item: "Oatmeal with Banana" },
        { type: "Lunch", item: "Turkey Sandwich" },
        { type: "Dinner", item: "Vegetable Stir Fry" },
      ],
    },
    Tuesday: {
      macros: { protein: 100, carbs: 90, fats: 40 },
      meals: [
        { type: "Breakfast", item: "Protein Shake" },
        { type: "Lunch", item: "Chicken Salad" },
        { type: "Dinner", item: "Steak with Rice" },
      ],
    },
    Wednesday: {
      macros: { protein: 50, carbs: 200, fats: 20 },
      meals: [
        { type: "Breakfast", item: "Toast & Eggs" },
        { type: "Lunch", item: "Pasta Primavera" },
        { type: "Dinner", item: "Baked Cod" },
      ],
    },
    Thursday: {
      macros: { protein: 90, carbs: 110, fats: 45 },
      meals: [
        { type: "Breakfast", item: "Smoothie Bowl" },
        { type: "Lunch", item: "Burrito Bowl" },
        { type: "Dinner", item: "Shrimp Tacos" },
      ],
    },
    Friday: {
      macros: { protein: 70, carbs: 130, fats: 35 },
      meals: [
        { type: "Breakfast", item: "Greek Yogurt & Honey" },
        { type: "Lunch", item: "Sushi Rolls" },
        { type: "Dinner", item: "Chicken Parmesan" },
      ],
    },
    Saturday: {
      macros: { protein: 120, carbs: 80, fats: 60 },
      meals: [
        { type: "Breakfast", item: "Pancakes" },
        { type: "Lunch", item: "Burger & Sweet Potato Fries" },
        { type: "Dinner", item: "Roast Chicken" },
      ],
    },
  };

  const currentDayData = mealData[selectedDay];

  const hasData =
    currentDayData.macros.protein +
      currentDayData.macros.carbs +
      currentDayData.macros.fats >
    0;

  const pieData = hasData
    ? [
        { name: "Protein", value: currentDayData.macros.protein },
        { name: "Carbohydrates", value: currentDayData.macros.carbs },
        { name: "Fats", value: currentDayData.macros.fats },
      ]
    : [
        { name: "Protein", value: 1 },
        { name: "Carbohydrates", value: 1 },
        { name: "Fats", value: 1 },
      ];

  // Normal colors when there is data
  // OR greyed-out colors when no data
  const COLORS = hasData
    ? ["#54E8AC", "#4FC3F7", "#E6FF93"] // normal colors
    : ["#ccc", "#bbb", "#aaa"]; // greyed-out placeholder colors

  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const toggleMeal = (mealType) => {
    setExpandedMeal(expandedMeal === mealType ? null : mealType);
  };

  return (
    <div className={styles.container}>
      {/* Day Selector */}
      <div className={styles.daySelector}>
        {daysOfWeek.map((day) => (
          <button
            key={day}
            className={`${styles.dayButton} ${
              selectedDay === day ? styles.activeDay : ""
            }`}
            onClick={() => setSelectedDay(day)}
          >
            {day.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Meal List and pie chart */}
      <div className={styles.mainContent}>
        {/* LEFT: Add Food Menu */}
        <div className={styles.leftPanel}>
          <AddFoodMenu />
        </div>

        {/* RIGHT: Pie Chart */}
        <div className={styles.rightPanel}>
          <div className={styles.chartLayout}>
            {/* Left side: title + legend */}
            <div className={styles.leftChartInfo}>
              <h3 className={styles.chartTitle}>
                Your Macronutrients Overview
              </h3>
              <div className={styles.customLegend}>
                <div className={styles.legendItem}>
                  <span
                    className={styles.colorBox}
                    style={{ backgroundColor: "#54E8AC" }}
                  ></span>
                  <span>Protein</span>
                </div>
                <div className={styles.legendItem}>
                  <span
                    className={styles.colorBox}
                    style={{ backgroundColor: "#4FC3F7" }}
                  ></span>
                  <span>Carbohydrates</span>
                </div>
                <div className={styles.legendItem}>
                  <span
                    className={styles.colorBox}
                    style={{ backgroundColor: "#E6FF93" }}
                  ></span>
                  <span>Fats</span>
                </div>
              </div>
            </div>

            {/* Right side: actual pie chart */}
            <div className={styles.chartWrapper}>
              <PieChart width={300} height={300}>
                <Pie
                  data={pieData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label={hasData}
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          </div>

          {!hasData && <p className={styles.noMeals}>No meals logged yet</p>}
        </div>
      </div>
    </div>
  );
};

export default MealPlanOverview;
