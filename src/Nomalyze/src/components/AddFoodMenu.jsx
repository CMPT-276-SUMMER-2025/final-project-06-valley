import styles from "../styles/AddFoodMenu.module.css"
import {useState} from "react"
import exitButton from "../assets/AddFoodMenu/exit.png"
import MyMealButton  from "../assets/AddFoodMenu/MyMeals.png"
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png"
import SearchBar from "./SearchBar.jsx"
import {BrowserMultiFormatReader} from '@zxing/library'


export default function AddFoodMenu () {

    const barcodeReader = new BrowserMultiFormatReader()
    const [imageURL, setImageURL] = useState(null);
    const [barcode, setBarcode] = useState("");
    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");

    const [showScanned, setShowScanned] = useState(false)

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file)
        setImageURL(url)

        barcodeReader.decodeFromImageUrl(url)
            .then((result) => {
                const scannedCode = result.getText();
                setBarcode(scannedCode);
                fetchProduct(scannedCode);
                console.log(`barcode is, ${scannedCode}`)
            })
            .catch((error) => {
                console.error("Failed to decode barcode:", error)
                setError("Cannot read barcode. Please try another image")
            })            
    }

    const fetchProduct = async (code) => {
        try {
            const result = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json?lc=en`)
            const data = await result.json()

            if (data.status === 1) {
                setProduct(data.product);
                setError("");
                setShowScanned(true);
            }

            else {
                setProduct(null);
                setError("Product not found");
                setShowScanned(true);
            }
        }
        catch (error) {
            console.error("API error:", error)
            setError("Failed to fetch product data")
            setShowScanned(true);
        }
    }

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
                
                {showScanned && (
                    <div className={styles.ScannedFood}>
                        <button className={styles.closeButton} onClick={() => setShowScanned(false)}>
                            <img src={exitButton} alt="Exit button" className={styles.exitImage}/>
                        </button>
                        {barcode && (
                        <p className={styles.barcodeText}>Scanned Barcode: {barcode}</p>
                        )}

                        {error && (
                            <p className={styles.errorText}> {error} </p>
                        )}

                        {product && (
                            <div className={styles.productInfo}>
                                <h1>{product.product_name}</h1>
                                <p>Brand: {product.brand}</p>
                                <p>Calories: {product.nutriments["energy-kcal"] }</p>
                                <p>Allergens: {product.allergens || "None listed" } </p>
                            </div>
                        )}
                    </div>    
                )}  

                <div className={styles.buttonimageContainer}>
                    
                    <button className={styles.button}><img className={styles.buttonimage} src={MyMealButton} alt="My Meals Button"/></button>
                    <button className={styles.button} onClick={() => document.getElementById('barcode-file-input').click()}>
                        <img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button"/> 
                    </button> 

                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{display: 'none'}} id="barcode-file-input">
                    </input>                  
                </div>
            </div>
            
            <div className={styles.bottom}>
                <h1 className={styles.subheader}>History</h1>
            </div>

        </div>
    )
}