import styles from "../styles/YourMealPlans.module.css";
import dots from "../assets/YourMealPlans/dots.png";
import plusSign from "../assets/YourMealPlans/plusSign.png";
import CreateMealPlan from "../components/CreateMealPlanButton";
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import trash from "../assets/YourMealPlans/trash.png"
import Button from "../components/Button"
import Footer from '../components/Footer.jsx'

export default function YourMealPlans() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const [mealPlans, setMealPlans] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("MealPlans");
      const parsed = stored ? JSON.parse(stored) : {};

      const plansArray = Object.values(parsed);
      setMealPlans(plansArray);
    } catch (e) {
      setMealPlans([]);
    }
  }, []);

  return (
    <div>
      <h1 className={styles.title}>Your Meal Plans</h1>

      <div className={styles.container}>
        {mealPlans.length === 0 ? (
          <p className={styles.p}>
            Nothing here so far! Create a new meal plan
          </p>
        ) : (
          mealPlans
            .filter((plan) => plan && plan.name)
            .map((plan, index) => (
              <div className={styles.mealplancontainer} key={index}>
                <Link
                  className={styles.mealplan}
                  to={`/meal-plan/${encodeURIComponent(plan.name)}`}
                >
                  <span className={styles.text}>{plan.name}</span>
                  <img className={styles.dots} src={dots} alt="3 dots" />
                </Link>
              </div>
            ))
          // mealPlans.map((plan, index) => (
          //     <div className={styles.mealplancontainer}>
          //         <Link className={styles.mealplan} key={index} to={`/meal-plan/${encodeURIComponent(plan.name)}`}>
          //             <span className={styles.text}>{plan.name}</span>
          //             <img className={styles.dots} src={dots} alt="3 dots"/>
          //         </Link>
          //     </div>
          // ))
        )}

        <div className={styles.createplancontainer}>
          <button
            className={styles.createplan}
            type="button"
            onClick={() => setShow(true)}
          >
            <span>Create a Meal Plan</span>
            <img className={styles.plus} src={plusSign} alt="plus sign"></img>
          </button>
          <CreateMealPlan
            trigger={show}
            onClose={() => setShow(false)}
            onDone={(name) => {
              setShow(false);
              navigate(`/meal-plan/${encodeURIComponent(name)}`);
            }}
          />
        </div>
      </div>

      <div className={styles.footer}>
            <Footer beigeBG={true}></Footer>
      </div>
    </div>
  );
}
