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
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit officia dolorum qui, minus officiis iure ratione quae eum totam provident voluptatum corrupti blanditiis eos numquam aliquam corporis veniam suscipit amet.</p>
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
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aliquam perferendis iure mollitia explicabo esse hic. Quas et animi temporibus est dicta, corrupti odit non vitae. Ipsam accusamus numquam eos cupiditate?</p>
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
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni nihil placeat laborum voluptatibus laboriosam architecto, eius debitis odit soluta, ipsam doloremque excepturi consequuntur officiis accusamus neque iure commodi quasi! Optio.
                </p>
                

                <div className={styles.cards2}>
                    <InfoCard title="Create Meal Plan" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam expedita exercitationem a amet quibusdam doloremque vero ut dolor dolorem, dignissimos consequatur officia reprehenderit nisi porro? Sequi adipisci cumque repellendus tempora!" image={createMealPlanCard} alt="three food containers stacked on top of each other"/>

                    <InfoCard title="Scan a Barcode" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam expedita exercitationem a amet quibusdam doloremque vero ut dolor dolorem, dignissimos consequatur officia reprehenderit nisi porro? Sequi adipisci cumque repellendus tempora!" image={scanBarcodeCard} alt="a shopping basket with groceries and a barcode on the top left"/>

                    <InfoCard title="View Your Macros" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam expedita exercitationem a amet quibusdam doloremque vero ut dolor dolorem, dignissimos consequatur officia reprehenderit nisi porro? Sequi adipisci cumque repellendus tempora!" image={viewMacroCard} alt="A woman eating salad with a pie chart behind her"/>
                </div>

            </section>
            <Footer beigeBG={true}/>
        </div>
    );
}

export default Home