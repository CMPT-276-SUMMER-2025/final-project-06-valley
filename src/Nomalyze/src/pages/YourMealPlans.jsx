import styles from "../styles/YourMealPlans.module.css";
import dots from "../assets/YourMealPlans/dots.png";
import plusSign from "../assets/YourMealPlans/plusSign.png";
import CreateMealPlan from "../components/CreateMealPlanButton";
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import trash from "../assets/YourMealPlans/trash.png";
import Button from "../components/Button";
import Rename from "../components/RenameMealPlan";
import Footer from "../components/Footer.jsx";
import MealGenerator from "../components/MealGenerator";
import MealPlanOverview from "./MealPlanOverview.jsx";


export default function YourMealPlans() 
{
    const [show, setShow] = useState(false);
    const navigate = useNavigate();
    const [mealPlans, setMealPlans] = useState([]);
    const [showOptions, setShowOptions] = useState(null);
    const [warn, setWarn] = useState(null);

    useEffect(() => 
    {
        try 
        {
            const stored = localStorage.getItem("MealPlans");
            const parsed = stored ? JSON.parse(stored) : {};

            const plansArray = Object.values(parsed);
            setMealPlans(plansArray);
        }
        catch (e) 
        {
            setMealPlans([]);
        }
    }, []);

    const onRenameComplete = (oldName, newName) => 
    {

        console.log("calling rename", oldName, "changed to", newName);
        const stored = localStorage.getItem("MealPlans");
        const plans = stored ? JSON.parse(stored) : {};

        if (!plans[oldName] || plans[newName]) 
        {
            return;
        }

        plans[newName] = { ...plans[oldName], name: newName };
        delete plans[oldName];

        localStorage.setItem("MealPlans", JSON.stringify(plans));
    
        setMealPlans(Object.values(plans));
        setShowOptions(null);

        
    };

    const onDelete = (name) => 
    {
        const stored = localStorage.getItem("MealPlans");
        const plans = stored ? JSON.parse(stored) : {};

        if (!plans[name]) 
        {
            return;
        }

        delete plans[name];

        localStorage.setItem("MealPlans", JSON.stringify(plans));

        setMealPlans(Object.values(plans));

        setWarn(null);
        setShowOptions(null);
    };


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
                            <div key={plan.name} className={styles.wrapper}>
                                <div className={styles.mealplancontainer}>
                                    <Link state={{ mealPlanName: plan.name }} className={styles.mealplan} key={index} to={`/meal-plan/${encodeURIComponent(plan.name)}`}>
                                        <span className={styles.text}>{plan.name}</span>
                                    </Link>

                                    <div className={styles.dropdown}>
                                        <button className={styles.dotsButton} onClick={() => setShowOptions(showOptions === plan.name ? null : plan.name)}>
                                            <img className={styles.dots} src={dots} alt="3 dots"/>
                                        </button>
                                    </div>
                                </div>
                        
                                {showOptions === plan.name && (
                                    <div key={plan.name} className={styles.options}>
                                        <Rename className={styles.optionButton} name={plan.name} onRenameComplete={onRenameComplete} onCancel={() => setShowOptions(null)}/>
                                        <button className={styles.optionButton}>
                                            <div className={styles.deleteButton} onClick={() => 
                                            {
                                                setWarn(plan.name); setShowOptions(null);
                                            }}>
                                                <span>Delete Meal Plan</span>
                                                <img className={styles.trash} src={trash} alt="trash button"/>
                                            </div>
                                        </button>
                                    </div>
                                )}

                            </div>
                
                        ))
                            
                )}

                {warn && (
                    <>
                        <div className={styles.overlay} />
                        <div className={styles.warnWrapper}>
                            <h1 className={styles.warn}>Are you sure you want delete {warn} ?</h1>
                            <div className={styles.warnButtonContainer}>
                                <Button text="Yes" bvariant="darkGreen" className={styles.warnButton} onClick={() => onDelete(warn)}/>
                                <Button text="No" bvariant="darkGreen" className={styles.warnButton} onClick={() => 
                                {
                                    setWarn(null); setShowOptions(null);
                                }}/>
                            </div>
                        </div>
                    </>
            
                )}
                
                <div className={styles.createplancontainer}>
                    <button className={styles.createplan} type="button" onClick={() => setShow(true)}> 
                        <span>Create a Meal Plan</span> 
                        <img className={styles.plus} src={plusSign} alt="plus sign" />
                    </button>
                    <CreateMealPlan trigger={show} onClose={() => setShow(false)} onDone = {(name) => 
                    {
                        setShow(false); navigate(`/meal-plan/${encodeURIComponent(name)}`);
                    }}/>    
                </div>

                <div className={styles.MealGeneratorContainer}>
                    <MealGenerator />
                </div>
            </div>
        
            <div className={styles.footer}>
                <Footer beigeBG={true} />
            </div>
        
        </div>
        
    );
}