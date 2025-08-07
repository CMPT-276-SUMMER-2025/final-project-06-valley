import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Home.module.css'
import Button from "../components/Button.jsx"
import heroGuy from '/src/assets/Home/heroGuy.png';
import whiteLogo from '/src/assets/Home/whiteLogo.png';
import createMealPlanCard from '/src/assets/Home/createMealPlanCard.png';
import scanBarcodeCard from '/src/assets/Home/scanBarcodeCard.png';
import viewMacroCard from '/src/assets/Home/viewMacroCard.png';
import InfoCard from '../components/InfoCard';
import Footer from '../components/Footer.jsx';

/**
 * Home Component
 * 
 * The main landing page component for the Nomalyze application.
 * Features a hero section with branding, an informational banner with statistics,
 * and a comprehensive overview of the app's three core features.
 * Includes navigation functionality and calls-to-action for user engagement.
 * 
 * @returns {JSX.Element} The complete home page with hero, banner, and feature sections
 */
function Home(){
    // Hook for programmatic navigation between routes
    const navigate = useNavigate();

    /**
     * Handles navigation to meal plan creation/landing page
     * Triggered when user clicks "Create a Meal Plan" button
     */
    const handleCreateMealPlan = () => {
        navigate('/meal-plan-landing');
    };

    return (
        <div className={styles.app}>
            {/* Hero section - Main landing area with branding and introduction */}
            <section className={styles.hero}>
                {/* Left side: Text content and branding */}
                <div className={styles.heroText}>
                    <h1>nomalyze</h1>
                    <p>
                        Nomalyze is your nutrition companion for simplified meal planning and health tracking. 
                        Create personalized meal plans, scan barcodes to analyze food products, and track your 
                        macronutrients to achieve your fitness goals.
                    </p>
                    <div className={styles.buttons}>
                        {/* Placeholder for future call-to-action buttons */}
                        {/* Place get started and learn more buttons here later */}
                    </div>
                </div>
                
                {/* Right side: Hero image */}
                <div className={styles.heroImg}>
                    <img 
                        src={heroGuy} 
                        alt="Man lifting weights with dumbbells in hand and a barbell on the ground"
                    />
                </div>
            </section>

            {/* Banner section - Informational strip with statistics and logo */}
            <section className={styles.banner}>
                {/* Engaging fact about food decisions to highlight the app's value */}
                <p>
                    Did you know? The average person makes over 200 food-related decisions every day! 
                    With Nomalyze, we help make those choices easier and healthier by providing instant 
                    nutrition insights at your fingertips.
                </p>
                
                {/* Inline logo for brand reinforcement */}
                <div className={styles.logoInline}>
                    <img src={whiteLogo} alt="white Nomalyze logo" />
                </div>
            </section>

            {/* Meal plans section - Core features overview */}
            <section className={styles.mealPlans}>
                {/* Section header with title and primary action button */}
                <div className={styles.mealPlansHeader}>
                    <h2>Meal Plans</h2>
                    {/* Main call-to-action button for meal plan creation */}
                    <Button 
                        text="Create a Meal Plan" 
                        bvariant="green" 
                        tvariant="textStyle1" 
                        arrow={true} 
                        onClick={handleCreateMealPlan}
                    />
                </div>
                
                {/* Section description explaining the app's capabilities */}
                <p className={styles.mealPlansDesc}>
                    Take control of your nutrition with Nomalyze's three powerful features. Create personalized 
                    meal plans tailored to your goals. Instantly scan barcodes for detailed nutritional 
                    information. Track your daily macros with easy-to-read charts.
                </p>
                
                {/* Feature cards grid - Three main app features */}
                <div className={styles.cards}>
                    {/* Feature 1: Meal Plan Creation */}
                    <InfoCard 
                        title="Create Meal Plan" 
                        desc="Design custom meal plans tailored to your fitness goals and dietary preferences. Whether you're an expert or beginner, get personalized nutrition advice that fit your lifestyle." 
                        image={createMealPlanCard} 
                        alt="three food containers stacked on top of each other"
                    />

                    {/* Feature 2: Barcode Scanning */}
                    <InfoCard 
                        title="Scan a Barcode" 
                        desc="Instantly access detailed nutritional information by importing a picture of a barcode. Make informed food choices with comprehensive macro breakdowns." 
                        image={scanBarcodeCard} 
                        alt="a shopping basket with groceries and a barcode on the top left"
                    />

                    {/* Feature 3: Macro Tracking */}
                    <InfoCard 
                        title="View Your Macros" 
                        desc="Track your daily macro intake with intuitive charts and visualizations. Monitor your progress and stay on target with your nutrition goals through clear, direct data." 
                        image={viewMacroCard} 
                        alt="A woman eating salad with a pie chart behind her"
                    />
                </div>
            </section>
            
            {/* Footer with beige background theme */}
            <Footer beigeBG={true}/>
        </div>
    );
}

export default Home