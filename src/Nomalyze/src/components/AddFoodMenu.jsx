import styles from "../styles/AddFoodMenu.module.css"
import React, {useState, useRef, useEffect} from "react"
import exitButton from "../assets/AddFoodMenu/exit.png"
import MyMealButton  from "../assets/AddFoodMenu/MyMeals.png"
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png"
import SearchBar from "./SearchBar.jsx"
import BarcodeScan from "./BarcodeScan.jsx"


// export default function AddFoodMenu({ mealPlanName }) {
//     const [showScanned, setShowScanned] = useState(false);
//     const scannerRef = useRef();

//     useEffect(() => {
//     if (showScanned && scannerRef.current) {
//         scannerRef.current.openFileDialog();
//     }
//     }, [showScanned]);


//     return (
//         <>
//             <div>
//                 <div className={styles.top}>
//                     <div className={styles.topRow}>
//                     <h1 className={styles.header}>Add Food</h1>
//                     <button className={styles.exit}>
//                         <img className={styles.exitImage} src={exitButton} />
//                     </button>
//                     </div>
//                     <SearchBar mealPlanName={mealPlanName} />

//                     <div className={styles.buttonimageContainer}>
//                     <button className={styles.button}>
//                         <img className={styles.buttonimage} src={MyMealButton} alt="My Meals Button" />
//                     </button>
//                     <button className={styles.button} onClick={() => setShowScanned(true)}>
//                         <img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button" />
//                     </button>
//                     </div>
//                 </div>

//                 <div className={styles.bottom}>
//                     <h1 className={styles.subheader}>History</h1>
//                 </div>
//             </div>

//             {showScanned && (
//             <div className={styles.overlay}>
//                 <BarcodeScan ref={scannerRef} onClose={() => setShowScanned(false)} mealPlanName={mealPlanName} />
//             </div>
//             )}
//         </>
//     );
// }

export default function AddFoodMenu({ mealPlanName, isOpen, onClose, onAddFood, day, mealType }) {
    const [showScanned, setShowScanned] = useState(false);
    const scannerRef = useRef();

    useEffect(() => {
        if (showScanned && scannerRef.current) {
            scannerRef.current.openFileDialog();
        }
    }, [showScanned]);

    // Handle adding food manually (for testing)
    const handleManualAdd = () => {
        const newItem = prompt(`Add a food item to ${mealPlanName}:`);
        if (newItem && newItem.trim()) {
            onAddFood(newItem.trim());
        }
    };

    // Don't render if not open
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay background */}
            <div 
                className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
                onClick={onClose}
            >
                {/* Menu container that slides in */}
                <div 
                    className={`${styles.menuContainer} ${isOpen ? styles.menuOpen : ''}`}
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
        </>
    );
}