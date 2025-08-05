import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "../styles/MealPlanLanding.module.css";
import CreateMealPlan from "../components/CreateMealPlanButton";
import ViewMealPic from "../assets/MealPlanLanding/ViewMealPlan.png";
import NewMealPic from "../assets/MealPlanLanding/NewMealPlan.png";
import Footer from "../components/Footer.jsx";

export default function MealPLanMain () 
{

    const [show, setShow] = useState(false);
    const navigate = useNavigate();

    return (
        <>
            <div className={styles.wrapper}>
                <h1 className={styles.title}>Meal Plan</h1>
                <div className={styles.biocontainer}>
                    <p className={styles.bio}> 
                    Whether you're a beginner or an expert, your journey with 
                    Nomalyze is sure to help you build better habits and see real 
                    progress in your lifestyle. Stay motivated, track your meals, 
                    and watch your routines improve over time. Begin your journey 
                    by clicking one of the buttons below!
                    </p>
                </div>

                <div className={styles.buttoncontainer}>
                    <Link className={styles.button} to="/your-meal-plans">
                        <img className={styles.image} src={ViewMealPic} alt="View Meal Plan button" />
                    </Link>

                    <button className={styles.button} type="button" onClick={() => setShow(true)}>
                        <img className={styles.image} src={NewMealPic} alt="View Meal Plan button" />
                    </button>

                    <CreateMealPlan trigger={show} onClose={() => setShow(false)} onDone = {(name) => 
                    {
                        setShow(false); navigate(`/meal-plan/${encodeURIComponent(name)}`);
                    }}/>
                        
                </div>
            </div>
            <div className={styles.footer}>
                <Footer beigeBG={true}/>
            </div>
        </>
    );
}