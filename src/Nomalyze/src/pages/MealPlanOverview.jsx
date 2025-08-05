import styles from "../styles/MealPlanOverview.module.css";
import { useParams } from "react-router-dom";
import Footer from "../components/Footer.jsx";
import React, { useState } from "react";
import MealSection from "../components/MealSection";
import NutritionPieChart from "../components/PieChart";
import { useLocation } from "react-router-dom";

const MealPlanOverview = () => 
{
    const [selectedDay, setSelectedDay] = useState("Sunday");

    const daysOfWeek = [
        "Sunday",
        "Monday", 
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];

    const { name } = useParams();
    const location = useLocation();
    const mealPlanName = location.state?.mealPlanName || name;


    return (
        <div className={styles.container}>
            {/* Day Selector Bar */}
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

            {/* Meal List and pie chart - Original Layout */}
            <div className={styles.mainContent}>
                {/* LEFT: Meal Sections */}
                <div className={styles.leftPanel}>
                    <MealSection type="Breakfast" selectedDay={selectedDay} mealPlanName={mealPlanName} />
                    <MealSection type="Lunch" selectedDay={selectedDay} mealPlanName={mealPlanName} />
                    <MealSection type="Dinner" selectedDay={selectedDay} mealPlanName={mealPlanName} />
                    <MealSection type="Snack" selectedDay={selectedDay} mealPlanName={mealPlanName} />
                </div>

                {/* RIGHT: Pie Chart Component */}
                <NutritionPieChart selectedDay={selectedDay} mealPlanName={mealPlanName} />
            </div>

            <div className={styles.footer}>
                <Footer beigeBG={true} />
            </div>
        </div>
    );
};

export default MealPlanOverview;