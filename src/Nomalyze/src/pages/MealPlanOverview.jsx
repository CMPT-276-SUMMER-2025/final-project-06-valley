import styles from "../styles/MealPlanOverview.module.css"
import { useParams } from "react-router-dom"

export default function MealPlanOverview () {

    const { name } = useParams();

    return (
        <div>
            <h1>{name}</h1>
        </div>
    )
}