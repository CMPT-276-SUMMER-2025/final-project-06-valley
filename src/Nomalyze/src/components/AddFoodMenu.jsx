import styles from "../styles/AddFoodMenu.module.css"
import {useState} from "react"
import exitButton from "../assets/AddFoodMenu/exit.png"
import MyMealButton  from "../assets/AddFoodMenu/MyMeals.png"
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png"
import SearchBar from "./SearchBar.jsx"

export default function AddFoodMenu () {

    return (
        <div>
            <div className={styles.top}>
                <div className={styles.topRow}>
                    <h1 className={styles.header}>Add Food</h1>
                    <button className={styles.exit}>
                        <img className={styles.exitImage} src={exitButton}/>
                    </button>
                </div>

                <div>  
                    <SearchBar/>
                </div>  

                <div className={styles.buttonimageContainer}>
                    <button className={styles.button}><img className={styles.buttonimage} src={MyMealButton} alt="My Meals Button"/></button>
                    <button className={styles.button}><img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button"/> </button>                   
                </div>      
            </div>
            
            <div className={styles.bottom}>
                <h1 className={styles.subheader}>History</h1>
            </div>

        </div>
    )
}