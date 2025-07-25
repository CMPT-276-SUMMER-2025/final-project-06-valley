import styles from "../styles/MealPlanOverview.module.css";
import { useParams } from "react-router-dom";
import React, { useState } from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

// export default function MealPlanOverview () {

//     const { name } = useParams();

//     return (
//         <div>
//             <div className={styles.top}>
//                 <h1 className={styles.title}>{name}</h1>
//             </div>
//             <div className={styles.days}>
//                 <button>Sunday</button>
//                 <button>Monday</button>
//                 <button>Tuesday</button>
//                 <button>Wednesday</button>
//                 <button>Thursday</button>
//                 <button>Friday</button>
//                 <button>Saturday</button>
//             </div>
//         </div>
//     )
// }

const MealPlanOverview = () => {
  const [selectedDay, setSelectedDay] = useState("Sunday");

  // Empty initial data (Get from API later)
  const currentDayData = {
    meals: [],
    macros: { protein: 0, carbs: 0, fats: 0 },
  };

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
      ]; // equal dummy slices

  // Normal colors when there is data 
  // OR greyed-out colors when no data
  const COLORS = hasData
    ? ["#0DB58A", "#FFD95A", "#A07AFF"] // normal colors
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

      <div className={styles.content}>
        {/* Meal List */}
        <div className={styles.mealList}>
          {currentDayData.meals.length > 0 ? (
            currentDayData.meals.map((meal, index) => (
              <div key={index} className={styles.mealItem}>
                <strong>{meal.type}</strong>: {meal.item}
              </div>
            ))
          ) : (
            <p>No meals for {selectedDay}</p>
          )}
        </div>

        {/* Pie Chart */}
        <div className={styles.pieChartContainer}>
          <h3>Your Macronutrients Overview</h3>
          <PieChart width={250} height={250}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={hasData} // Only show if there’s data
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            {hasData && <Legend />}
          </PieChart>

          {/* Show when no meals */}
          {!hasData && <p>No meals logged yet</p>}
        </div>
      </div>
    </div>
  );
};

export default MealPlanOverview;
