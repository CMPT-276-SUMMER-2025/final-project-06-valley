import styles from "../styles/AddFoodMenu.module.css"
import React, {useState, useRef, useEffect} from "react"
import AddFoodForm from "./AddFoodForm.jsx"
import exitButton from "../assets/AddFoodMenu/exit.png"
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png"
import SearchBar from "./SearchBar.jsx"
import BarcodeScan from "./BarcodeScan.jsx"
import AddButton from "../assets/AddFoodMenu/AddButton.png"

/**
 * AddFoodMenu Component
 * 
 * A comprehensive modal menu for adding food items to meal plans.
 * Provides multiple ways to add food: search, barcode scanning, and history selection.
 * Features sliding animation and overlay functionality.
 * 
 * @param {Object} props - Component props
 * @param {string} props.mealPlanName - Name of the target meal plan
 * @param {boolean} props.isOpen - Controls whether the menu is visible/open
 * @param {Function} props.onClose - Callback function to close the menu
 * @param {Function} props.onAddFood - Callback function when food is added (currently unused)
 * @param {string} props.day - Day of the week for meal planning
 * @param {string} props.mealType - Type of meal (Breakfast, Lunch, Dinner, Snack)
 * 
 * @returns {JSX.Element|null} The AddFoodMenu component or null if not open
 */
export default function AddFoodMenu({ mealPlanName, isOpen, onClose, onAddFood, day, mealType }) {
    // State to control barcode scanner visibility
    const [showScanned, setShowScanned] = useState(false);
    
    // Reference to the barcode scanner component for direct method calls
    const scannerRef = useRef();
    
    // State to control AddFoodForm visibility and track selected food item
    const [showForm, setShowForm] = useState(null);

    // State to control animations
    const [render, setRender] = useState(isOpen)

    /**
     * Effect hook to automatically open file dialog when barcode scanner is shown
     * Ensures the file picker opens immediately when user clicks barcode button
     */
    useEffect(() => {
        if (showScanned && scannerRef.current) {
            scannerRef.current.openFileDialog();
        }
    }, [showScanned]);

    useEffect(() => {
        if (isOpen) {
            setRender(true)
        } else {
            const timeoutId = setTimeout(() => setRender(false), 1000)
            return () => clearTimeout(timeoutId)
        }
    }, [isOpen])

    // Retrieve food search history from localStorage, defaulting to empty array
    const history = JSON.parse(localStorage.getItem("History")) || [];

    // Early return if menu is not open - prevents rendering when closed
    if (!render) return null;

    return (
        <>
            {/* Main overlay background - clicking closes the menu */}
            <div 
                className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
                onClick={onClose}
            >
                {/* Menu container with sliding animation - prevents event bubbling */}
                <div 
                    className={`${styles.menuContainer} ${isOpen ? styles.menuOpen : styles.menuClose}`}
                    onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside menu
                >
                    {/* Top section containing header and main controls */}
                    <div className={styles.top}>
                        {/* Header row with title and close button */}
                        <div className={styles.topRow}>
                            <h1 className={styles.header}>Add Food</h1>
                            <button className={styles.exit} onClick={onClose}>
                                <img className={styles.exitImage} src={exitButton} alt="Close" />
                            </button>
                        </div>

                        {/* Main action components: search bar and barcode scanner */}
                        <div className={styles.topComponents}>
                            <SearchBar mealPlanName={mealPlanName} day={day} mealType={mealType}/>
                            <div className={styles.buttonimageContainer}>
                                {/* Barcode scanner trigger button */}
                                <button className={styles.button} onClick={() => setShowScanned(true)}>
                                    <img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom section containing food search history */}
                    <div className={styles.bottom}>
                        <h1 className={styles.subheader}>History</h1>
                        <div className={styles.historyWrapper}>
                            {/* Render history items if they exist and are valid */}
                            {history.length > 0 && history.filter(Boolean).map((history, index) => (
                                // Only render if history item exists (filter out null/undefined)
                                history ? (
                                    <div key={index} className={styles.historyContainer}>
                                        {/* History item display */}
                                        <div className={styles.history}>
                                            <p className={styles.historyProduct}>
                                                {history.product_name || "Unknown Product"}
                                            </p>
                                            <p className={styles.historyBrand}>
                                                {history.brands || "Unknown Brand"}
                                            </p>
                                        </div>
                                        {/* Add button for each history item */}
                                        <button 
                                            className={styles.historyButton} 
                                            onClick={() => setShowForm(history)}
                                        >
                                            <img className={styles.historyAdd} src={AddButton} alt=""/>
                                        </button>
                                    </div>
                                ) : null
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Barcode scanner overlay - shows when barcode scanning is activated */}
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

            {/* Add food form overlay - shows when a food item is selected */}
            {showForm && (
                <div className={styles.scannerOverlay}>
                    <AddFoodForm 
                        className={styles.addfood} 
                        foodItem={showForm} 
                        day={day} 
                        mealType={mealType}
                        mealPlanName={mealPlanName} 
                        onAdded={() => setShowForm(null)} 
                        onClose={() => setShowForm(null)}
                    />
                </div>
            )}
        </>
    );
}