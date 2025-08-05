import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from "react";
import { BrowserMultiFormatReader } from "@zxing/library";
import styles from "../styles/BarcodeScan.module.css";
import exitButton from "../assets/AddFoodMenu/exit.png";
import AddFoodForm from "./AddFoodForm";

const BarcodeScan = forwardRef(({ onClose, mealPlanName, day, mealType }, ref) => 
{
    const barcodeReader = new BrowserMultiFormatReader();
    const [imageURL, setImageURL] = useState(null);
    const [barcode, setBarcode] = useState("");
    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);
    const [showForm, setShowForm] = useState(null);


    useImperativeHandle(ref, () => ({
        openFileDialog: () => 
        {
            fileInputRef.current?.click();
        }
    }));


    const handleImageUpload = async (e) => 
    {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        setImageURL(url);

        barcodeReader.decodeFromImageUrl(url)
            .then((result) => 
            {
                const scannedCode = result.getText();
                setBarcode(scannedCode);
                fetchProduct(scannedCode);
            })
            .catch((error) => 
            {
                console.error("Failed to decode barcode:", error);
                setError("Cannot read barcode. Please try another image");
            });
    };

    const fetchProduct = async (code) => 
    {
        try 
        {
            const result = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json?lc=en`);
            const data = await result.json();

            if (data.status === 1) 
            {
                setProduct(data.product);
                setError("");
            }
            else 
            {
                setProduct(null);
                setError("Product not found");
            }
        }
        catch (error) 
        {
            console.error("API error:", error);
            setError("Failed to fetch product data");
        }
    };

    const closeAndReset = () => 
    {
        if (fileInputRef.current) 
        {
            fileInputRef.current.value = null;
        }
        onClose();
    };
    

    return (
        <div>
            <input
                data-testid="file-input"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => 
                {
                    if (e.target.files.length === 0) 
                    {
                        closeAndReset(); 
                        return;
                        
                    } 
                    handleImageUpload(e);
                }}
                style={{ display: "none" }}
            />

            {imageURL && (
                <div className={styles.ScannedFoodContainer}>
                    <div className={styles.ScannedFood}>
                        <div className={styles.exitRow}>
                            <button className={styles.closeButton} onClick={closeAndReset}>
                                <img src={exitButton} alt="Exit button" className={styles.exitImage} />
                            </button>
                        </div>

                        {error && <p className={styles.errorText}>{error}</p>}

                        {product && (
                            <div className={styles.productInfo}>
                                <div>
                                    <h1 className={styles.productName}>{product.product_name}</h1>
                                    <p>Brand: {product.brand || "Unknown"}</p>
                                    {barcode && <p className={styles.barcodeText}>Scanned Barcode: {barcode}</p>}
                                    <p>Calories per 100 gram: {product.nutriments["energy-kcal"]}</p>
                                    <p>Allergens: {product.allergens || "None listed"}</p>
                                </div>
                                <div>
                                    {(product.image_front__url || product.image_thumb_url) && (
                                        <img src={product.image_front_url || product.image_thumb_url} alt={product.product_name} width="100"/> )}
                                </div>
                            </div>
                            
                        )}
                        <div className={styles.buttonContainer}>
                            <button className={styles.addButton} onClick={() => setShowForm(product)}>Add to Meal Plan</button>
                        </div>
                        {showForm && (
                            <AddFoodForm foodItem={showForm} mealPlanName={mealPlanName} day={day} mealType={mealType} onAdded={() => setShowForm(null)} onClose={() => setShowForm(null)}/>
                        )}
                    </div>

                </div>
            )}
        </div>
    );
});

export default BarcodeScan;
