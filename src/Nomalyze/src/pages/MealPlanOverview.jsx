import styles from "../styles/MealPlanOverview.module.css"
import { useParams } from "react-router-dom"
import Footer from '../components/Footer.jsx'

export default function MealPlanOverview () {

    const { name } = useParams();

    return (
        <div>
            <div className={styles.top}>
                <h1 className={styles.title}>{name}</h1>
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

            <div className={styles.footer}>
                <Footer beigeBG={true}/>
            </div>
        </div>
    )
}