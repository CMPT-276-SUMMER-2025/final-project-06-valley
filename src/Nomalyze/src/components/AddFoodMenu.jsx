import styles from "../styles/AddFoodMenu.module.css"
import {useState} from "react"
import SearchBar from "../assets/AddFoodMenu/SearchBar.png"
import exitButton from "../assets/AddFoodMenu/exit.png"

export default function AddFoodMenu () {

    return (
        <div className={styles.top}>
            <div className={styles.topRow}>
                <h1 className={styles.header}>Add Food</h1>
                <button className={styles.exit}>
                    <img className={styles.exitImage} src={exitButton}/>
                </button>
            </div>

            <div className={styles.searchContainer}>  
                <img className={styles.image} src={SearchBar} alt="search bar magnifying glass"/>
                <input className={styles.searchbar} placeholder="Search for a food" />
            </div>        
        </div>
    )
}