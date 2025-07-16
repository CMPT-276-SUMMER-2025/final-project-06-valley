import React from "react";
import styles from "../styles/MealPlanLanding.module.css";
import { useNavigate } from "react-router-dom";

const MealPlanLanding = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <h1 className={styles.title}>Meal Plan</h1>
        <p className={styles.description}> {/* Fill in your description here */} </p>
      </div>
      <div className={styles.rightSection}>
        <button
          className={styles.button}
          onClick={() => navigate("/your-meal-plans")}
        >
          View Your Meal Plans
        </button>
        <button
          className={styles.button}
          onClick={() => navigate("/create-meal-plan")}
        >
          Create a New Meal Plan
        </button>
      </div>
    </div>
  );
};

export default MealPlanLanding;
