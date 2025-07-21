import styles from "../styles/AddFoodMenu.module.css"
import {useState} from "react"
import exitButton from "../assets/AddFoodMenu/exit.png"
import MyMealButton  from "../assets/AddFoodMenu/MyMeals.png"
import BarcodeButton from "..//assets/AddFoodMenu/Barcode.png"
import SearchBar from "./SearchBar.jsx"
import {BrowserMultiFormatReader} from '@zxing/library'


export default function AddFoodMenu () {

    const barcodeReader = new BrowserMultiFormatReader()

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
            })
            .catch((error) => {
                console.error("Failed to decode barcode:", error)
                setError("Cannot read barcode. Please try another image")
            })            
    }

    const fetchProduct = async (code) => {
        try {
            const result = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json`)
            const data = await result.json()

            if (data.status === 1) {
                setProduct(data.product);
                setError("")
            }

            else {
                setProduct(null);
                setError("Product not found")
            }
        }
        catch (error) {
            console.error("API error:", error)
            setError("Failed to fetch product data")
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

                <div className={styles.buttonimageContainer}>
                    <button className={styles.button}><img className={styles.buttonimage} src={MyMealButton} alt="My Meals Button"/></button>
                    <button className={styles.button} onClick={() => document.getElementById('barcode-file-input)').click()}>
                        <img className={styles.buttonimage} src={BarcodeButton} alt="Scan a Barcode Button"/> 
                    </button> 

                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{display: 'none'}} id="barcode-file-input"/>                  
                </div>      
            </div>
            
            <div className={styles.bottom}>
                <h1 className={styles.subheader}>History</h1>
            </div>

        </div>
    )
}