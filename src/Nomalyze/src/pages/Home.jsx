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

import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Home.module.css";
import Button from "../components/Button.jsx";
import heroGuy from "/src/assets/Home/heroGuy.png";
import whiteLogo from "/src/assets/Home/whiteLogo.png";
import createMealPlanCard from "/src/assets/Home/createMealPlanCard.png";
import scanBarcodeCard from "/src/assets/Home/scanBarcodeCard.png";
import viewMacroCard from "/src/assets/Home/viewMacroCard.png";
import InfoCard from "../components/InfoCard";

function Home(){
    const navigate = useNavigate();

    const handleCreateMealPlan = () => {
        navigate('/meal-plan-landing');
    };

    return (
        <div className={styles.app}>
            {/* Hero section */}
            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <h1>nomalyze</h1>
                    <p>Nomalyze is your nutrition companion for simplified meal planning and health tracking. Create personalized meal plans, scan barcodes to analyze food products, and track your macronutrients to achieve your fitness goals.</p>
                    <div className={styles.buttons}>
                        {/* Place get started and learn more buttons here later */}
                    </div>
                </div>
                <div className={styles.heroImg}>
                    <img src={heroGuy} alt="Man lifting weights with dumbbells in hand and a barbell on the ground"/>
                </div>
            </section>

            {/* Banner section */}
            <section className={styles.banner}>
                <p>Did you know? The average person makes over 200 food-related decisions every day! With Nomalyze, we help make those choices easier and healthier by providing instant nutrition insights at your fingertips.</p>
                <div className={styles.logoInline}>
                    <img src={whiteLogo} alt="white Nomalyze logo" />
                </div>
            </section>

            {/* Meal plans section */}
            <section className={styles.mealPlans}>
                <div className={styles.mealPlansHeader}>
                    <h2>Meal Plans</h2>
                    <Button text="Create a Meal Plan" bvariant="green" tvariant="textStyle1" arrow={true} onClick={handleCreateMealPlan}/>
                    {/* <button className={styles.primaryBtn}>Create a Meal Plan</button> */}
                </div>
                <p className={styles.mealPlansDesc}>
                Take control of your nutrition with Nomalyze's three powerful features. Create personalized meal plans tailored to your goals. Instantly scan barcodes for detailed nutritional information. Track your daily macros with easy-to-read charts.
                </p>
                

                <div className={styles.cards2}>
                    <InfoCard title="Create Meal Plan" desc="Design custom meal plans tailored to your fitness goals and dietary preferences. Whether you're bulking, cutting, or maintaining, get personalized nutrition recommendations that fit your lifestyle." image={createMealPlanCard} alt="three food containers stacked on top of each other"/>

                    <InfoCard title="Scan a Barcode" desc="Instantly access detailed nutritional information by scanning product barcodes with your camera. Make informed food choices on the go with comprehensive ingredient lists and macro breakdowns." image={scanBarcodeCard} alt="a shopping basket with groceries and a barcode on the top left"/>

                    <InfoCard title="View Your Macros" desc="Track your daily protein, carbs, and fat intake with intuitive charts and visualizations. Monitor your progress and stay on target with your nutrition goals through clear, direct data." image={viewMacroCard} alt="A woman eating salad with a pie chart behind her"/>
                </div>

            </section>
            <Footer beigeBG={true}/>
        </div>
    );
}

export default Home