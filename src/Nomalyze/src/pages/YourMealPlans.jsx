import styles from "../styles/YourMealPlans.module.css"
import CreateMealButton from "../components/CreateMealPlanButton"
import { useState } from "react"

export default function YourMealPlans () {

    function TriggerCreate () {

    }

    return (
        <div>
            <h1 className={styles.title}>Your Meal Plans</h1>
            <button onCLick={TriggerCreate}>Create Meal Plan</button>
            <CreateMealButton trigger={true}>
                <h3>create your meal plan</h3>
            </CreateMealButton>
        </div>
        
    )
}