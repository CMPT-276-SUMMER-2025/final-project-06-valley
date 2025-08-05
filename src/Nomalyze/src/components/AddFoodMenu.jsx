import styles from "../styles/AddFoodMenu.module.css";
import React, { useState, useRef, useEffect } from "react";
import AddFoodForm from "./AddFoodForm.jsx";
import exitButton from "../assets/AddFoodMenu/exit.png";
import MyMealButton  from "../assets/AddFoodMenu/MyMeals.png";
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png";
import SearchBar from "./SearchBar.jsx";
import BarcodeScan from "./BarcodeScan.jsx";
import AddButton from "../assets/AddFoodMenu/AddButton.png";


export default function AddFoodMenu({ mealPlanName, isOpen, onClose, onAddFood, day, mealType }) 
{
    const [showScanned, setShowScanned] = useState(false);
    const scannerRef = useRef();
    const [showForm, setShowForm] = useState(null);

    useEffect(() => 
    {
        if (showScanned && scannerRef.current) 
        {
            scannerRef.current.openFileDialog();
        }
    }, [showScanned]);

    // Handle adding food manually (for testing)
    const handleManualAdd = () => 
    {
        const newItem = prompt(`Add a food item to ${mealPlanName}:`);
        if (newItem && newItem.trim()) 
        {
            onAddFood(newItem.trim());
        }
    };

    const history = JSON.parse(localStorage.getItem("History")) || [];

    // Don't render if not open
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay background */}
            <div 
                className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ""}`}
                onClick={onClose}
            >
                {/* Menu container that slides in */}
                <div 
                    className={`${styles.menuContainer} ${isOpen ? styles.menuOpen : ""}`}
                    onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside menu
                >
                    <div className={styles.top}>
                        <div className={styles.topRow}>
                            <h1 className={styles.header}>Add Food</h1>
                            <button className={styles.exit} onClick={onClose}>
                                <img className={styles.exitImage} src={exitButton} alt="Close" />
                            </button>
                        </div>
                        <SearchBar mealPlanName={mealPlanName} day={day} mealType={mealType}/>

                        <div className={styles.buttonimageContainer}>
                            <button className={styles.button} onClick={handleManualAdd}>
                                <img className={styles.buttonimage} src={MyMealButton} alt="My Meals Button" />
                            </button>
                            <button className={styles.button} onClick={() => setShowScanned(true)}>
                                <img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button" />
                            </button>
                        </div>
                    </div>

                    <div className={styles.bottom}>
                        <h1 className={styles.subheader}>History</h1>
                        <div className={styles.historyWrapper}>
                            {history.length > 0 && history.filter(Boolean).map((history, index) => (
                                history ? (<div key={index} className={styles.historyContainer}>
                                    <div className={styles.history}>
                                        <p className={styles.historyProduct}>{history.product_name || "Unknown Product"}</p>
                                        <p className={styles.historyBrand}>{history.brands || "Unknown Brand"}</p>
                                    </div>
                                    <button className={styles.historyButton} onClick={() => setShowForm(history)}>
                                        <img className = {styles.historyAdd} src={AddButton} alt=""/>
                                    </button>
                                </div>
                                ) : null
                            ))}
                        </div>

                    </div>
                </div>
            </div>

            {showScanned && (
                <div className={styles.scannerOverlay}>
                    <BarcodeScan 
                        ref={scannerRef} 
                        onClose={() => setShowScanned(false)} 
                        mealPlanName={mealPlanName}
                        day={day}
                        mealType={mealType}
                    />
                </div>
            )}

            {showForm && (
                <div className={styles.scannerOverlay}>
                    <AddFoodForm 
                        className={styles.addfood} 
                        foodItem={showForm} day={day} 
                        mealType={mealType}
                        mealPlanName={mealPlanName} 
                        onAdded={() => setShowForm(null)} 
                        onClose={() => setShowForm(null)}/>
                </div>
                    
            )}
        </>
    );
}