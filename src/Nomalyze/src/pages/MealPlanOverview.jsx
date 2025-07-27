import styles from "../styles/MealPlanOverview.module.css"
import { useParams } from "react-router-dom"
import AddFoodMenu from "../components/AddFoodMenu"
import { useEffect } from "react";

export default function MealPlanOverview () {

    const { name } = useParams();
    return (
        <div>
            <div className={styles.top}>
                <h1 className={styles.title}>{name}</h1>
                <AddFoodMenu mealPlanName={name}/>
            </div>
            <div className={styles.days}>
                <button>Sunday</button>
                <button>Monday</button>
                <button>Tuesday</button>
                <button>Wednesday</button>
                <button>Thursday</button>
                <button>Friday</button>
                <button>Saturday</button>
            </div>
        </div>
    )
}