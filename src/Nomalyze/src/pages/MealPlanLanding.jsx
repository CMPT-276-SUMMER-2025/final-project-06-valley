import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import styles from "../styles/MealPlanLanding.module.css"
import CreateMealPlan from "../components/CreateMealPlanButton"
import ViewMealPic from "../assets/MealPlanLanding/ViewMealPlan.png"
import NewMealPic from "../assets/MealPlanLanding/NewMealPlan.png"
import Footer from '../components/Footer.jsx'
import ChatBot from "../components/ChatBot";

/**
 * MealPlanMain Component
 * 
 * A landing page that serves as the entry point for meal plan functionality.
 * Provides two main pathways: viewing existing meal plans or creating new ones.
 * Features motivational content and integrates with the CreateMealPlan modal component.
 * Handles navigation flow between different meal plan related pages.
 * 
 * @returns {JSX.Element} The meal plan landing page with navigation options
 */
export default function MealPLanMain () {

    // State to control the visibility of the CreateMealPlan modal
    const [show, setShow] = useState(false);
    
    // Hook for programmatic navigation between routes
    const navigate = useNavigate();

    return (
        <>
            <div className={styles.wrapper}>
                {/* Page title */}
                <h1 className={styles.title}>Meal Plan</h1>
                
                {/* Motivational bio section */}
                <div className={styles.biocontainer}>
                    <p className={styles.bio}> 
                        Whether you're a beginner or an expert, your journey with 
                        Nomalyze is sure to help you build better habits and see real 
                        progress in your lifestyle. Stay motivated, track your meals, 
                        and watch your routines improve over time. Begin your journey 
                        by clicking one of the buttons below!
                    </p>
                </div>

                {/* Main action buttons container */}
                <div className={styles.buttoncontainer}>
                    {/* Button 1: Navigate to existing meal plans page */}
                    <Link className={styles.button} to="/your-meal-plans">
                        <img 
                            className={styles.image} 
                            src={ViewMealPic} 
                            alt="View Meal Plan button"
                        />
                    </Link>

                    {/* Button 2: Trigger creation of new meal plan */}
                    <button 
                        className={styles.button} 
                        type="button" 
                        onClick={() => setShow(true)}
                    >
                        <img 
                            className={styles.image} 
                            src={NewMealPic} 
                            alt="Create New Meal Plan button"
                        />
                    </button>

                    {/* CreateMealPlan modal component */}
                    <CreateMealPlan 
                        trigger={show} 
                        onClose={() => setShow(false)} 
                        onDone={(name) => {
                            // When meal plan creation is complete:
                            // 1. Close the modal
                            setShow(false); 
                            // 2. Navigate to the newly created meal plan page
                            navigate(`/meal-plan/${encodeURIComponent(name)}`);
                        }}
                    />
                </div>
            </div>
            
            {/* Footer section with beige background theme */}
            <div className={styles.footer}>
                <Footer beigeBG={true}/>
            </div>
            <ChatBot />
        </>
    )
}