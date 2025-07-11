import styles from "../styles/YourMealPlans.module.css"
import CreateMealButton from "../components/CreateMealPlanButton"
import React, {useState} from "react"

export default function YourMealPlans () {

    const [show, setShow] = useState(false);

    return (
        <div>
            <h1 className={styles.title}>Your Meal Plans</h1>
            <button className={styles.button} type="button" onClick={() => setShow(true)}>Create a Meal Plan</button>
            <CreateMealButton trigger={show} onClose={() => setShow(false)}/>
        </div>
        
    )
}