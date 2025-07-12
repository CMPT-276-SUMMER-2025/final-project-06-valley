import styles from "../styles/YourMealPlans.module.css"
import CreateMealPlan from "../components/CreateMealPlanButton"
import React, {useState} from "react"
import { useNavigate } from "react-router-dom";

export default function YourMealPlans () {

    const [show, setShow] = useState(false);
    const navigate = useNavigate();

    return (
        <div>
            <h1 className={styles.title}>Your Meal Plans</h1>
            <button className={styles.button} type="button" onClick={() => setShow(true)}>Create a Meal Plan</button>
            <CreateMealPlan trigger={show} onClose={() => setShow(false)} onDone = {(name) => {setShow(false); navigate(`/mealplan/${encodeURIComponent(name)}`);}}/>
        </div>
        
    )
}