// import React, { useState, useEffect } from "react";
// import { PieChart, Pie, Cell, Tooltip } from "recharts";
// import styles from "../styles/PieChart.module.css";

// const NutritionPieChart = ({ selectedDay, mealPlanName }) => {
//   const [macroData, setMacroData] = useState({ protein: 0, carbs: 0, fats: 0 });

//   // Calculate macros from localStorage data
//   useEffect(() => {
//     const calculateMacros = () => {
//       const allmealPlansJSON = localStorage.getItem("MealPlans");
//       const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
//       // const storageKey = `${selectedDay}_MealPlan`;
//       const dayData = allmealPlans[mealPlanName]?.[selectedDay];
      
//       let totalProtein = 0;
//       let totalCarbs = 0;
//       let totalFats = 0;

//       if (dayData) {
//         // Sum up macros from all meal types
//         ['Breakfast', 'Lunch', 'Dinner', 'Snack'].forEach(mealType => {
//           if (dayData[mealType] && dayData[mealType].items) {
//             dayData[mealType].items.forEach(item => {
//               totalProtein += item.protein || 0;
//               totalCarbs += item.carbs || 0;
//               totalFats += item.fat || 0;
//             });
//           }
//         });
//       }

//       setMacroData({
//         protein: totalProtein,
//         carbs: totalCarbs,
//         fats: totalFats
//       });
//     };

//     calculateMacros();

//     // Listen for meal plan updates
//     const handleMealPlanUpdate = () => {
//       calculateMacros();
//     };

//     window.addEventListener('mealPlanUpdated', handleMealPlanUpdate);
    
//     return () => {
//       window.removeEventListener('mealPlanUpdated', handleMealPlanUpdate);
//     };
//   }, [selectedDay]);

//   const hasData = macroData.protein + macroData.carbs + macroData.fats > 0;

//   const pieData = hasData
//     ? [
//         { name: "Protein", value: macroData.protein },
//         { name: "Carbohydrates", value: macroData.carbs },
//         { name: "Fats", value: macroData.fats },
//       ]
//     : [
//         { name: "Protein", value: 1 },
//         { name: "Carbohydrates", value: 1 },
//         { name: "Fats", value: 1 },
//       ];

//   // Normal colors when there is data OR greyed-out colors when no data
//   const COLORS = hasData
//     ? ["#54E8AC", "#4FC3F7", "#E6FF93"] // normal colors
//     : ["#ccc", "#bbb", "#aaa"]; // greyed-out placeholder colors

//   return (
//     <div className={styles.rightPanel}>
//       <div className={styles.chartLayout}>
//         {/* Left side: title + legend */}
//         <div className={styles.leftChartInfo}>
//           <h3 className={styles.chartTitle}>
//             Your Macronutrients Overview
//           </h3>
//           <div className={styles.customLegend}>
//             <div className={styles.legendItem}>
//               <span
//                 className={styles.colorBox}
//                 style={{ backgroundColor: "#54E8AC" }}
//               ></span>
//               <span>Protein ({macroData.protein}g)</span>
//             </div>
//             <div className={styles.legendItem}>
//               <span
//                 className={styles.colorBox}
//                 style={{ backgroundColor: "#4FC3F7" }}
//               ></span>
//               <span>Carbohydrates ({macroData.carbs}g)</span>
//             </div>
//             <div className={styles.legendItem}>
//               <span
//                 className={styles.colorBox}
//                 style={{ backgroundColor: "#E6FF93" }}
//               ></span>
//               <span>Fats ({macroData.fats}g)</span>
//             </div>
//           </div>
//         </div>

//         {/* Right side: actual pie chart */}
//         <div className={styles.chartWrapper}>
//           <PieChart width={300} height={300}>
//             <Pie
//               data={pieData}
//               dataKey="value"
//               cx="50%"
//               cy="50%"
//               outerRadius={90}
//               label={hasData}
//             >
//               {pieData.map((entry, index) => (
//                 <Cell
//                   key={`cell-${index}`}
//                   fill={COLORS[index % COLORS.length]}
//                 />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>
//       </div>

//       {/* {!hasData && <p className={styles.noMeals}>No meals logged yet</p>} */}
//     </div>
//   );
// };

// export default NutritionPieChart;

import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import styles from "../styles/PieChart.module.css";

const NutritionPieChart = ({ selectedDay, mealPlanName }) => {
  const [macroData, setMacroData] = useState({ protein: 0, carbs: 0, fats: 0 });

  // Helper function to round to two decimal places
  const roundToTwo = (num) => Math.round(num * 100) / 100;

  // Calculate macros from localStorage data
  useEffect(() => {
    const calculateMacros = () => {
      const allmealPlansJSON = localStorage.getItem("MealPlans");
      const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};
      
      const dayData = allmealPlans[mealPlanName]?.[selectedDay];
      
      let totalProtein = 0;
      let totalCarbs = 0;
      let totalFats = 0;

      if (dayData) {
        // Sum up macros from all meal types
        ['Breakfast', 'Lunch', 'Dinner', 'Snack'].forEach(mealType => {
          if (dayData[mealType] && dayData[mealType].items) {
            dayData[mealType].items.forEach(item => {
              totalProtein += item.protein || 0;
              totalCarbs += item.carbs || 0;
              totalFats += item.fat || 0;
            });
          }
        });
      }

      // Round the totals to avoid floating point precision errors
      setMacroData({
        protein: roundToTwo(totalProtein),
        carbs: roundToTwo(totalCarbs),
        fats: roundToTwo(totalFats)
      });
    };

    calculateMacros();

    // Listen for meal plan updates
    const handleMealPlanUpdate = () => {
      calculateMacros();
    };

    window.addEventListener('mealPlanUpdated', handleMealPlanUpdate);
    
    return () => {
      window.removeEventListener('mealPlanUpdated', handleMealPlanUpdate);
    };
  }, [selectedDay, mealPlanName]); // Added mealPlanName to dependency array

  const hasData = macroData.protein + macroData.carbs + macroData.fats > 0;

  const pieData = hasData
    ? [
        { name: "Protein", value: macroData.protein },
        { name: "Carbohydrates", value: macroData.carbs },
        { name: "Fats", value: macroData.fats },
      ]
    : [
        { name: "Protein", value: 1 },
        { name: "Carbohydrates", value: 1 },
        { name: "Fats", value: 1 },
      ];

  // Normal colors when there is data OR greyed-out colors when no data
  const COLORS = hasData
    ? ["#54E8AC", "#4FC3F7", "#E6FF93"] // normal colors
    : ["#ccc", "#bbb", "#aaa"]; // greyed-out placeholder colors

  // Custom tooltip to show rounded values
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

        {/* Right side: actual pie chart */}
        <div className={styles.chartWrapper}>
          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={hasData ? (entry) => `${roundToTwo(entry.value)}` : false}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </div>
      </div>

      {/* {!hasData && <p className={styles.noMeals}>No meals logged yet</p>} */}
    </div>
  );
};

export default NutritionPieChart;