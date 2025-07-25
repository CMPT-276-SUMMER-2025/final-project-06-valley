import React, { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import styles from "../styles/BarcodeScan.module.css";
import exitButton from "../assets/AddFoodMenu/exit.png";

const BarcodeScan = forwardRef(({ onClose }, ref) => {
    const barcodeReader = new BrowserMultiFormatReader();
    const [imageURL, setImageURL] = useState(null);
    const [barcode, setBarcode] = useState("");
    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);

    useImperativeHandle(ref, () => ({
        openFileDialog: () => {
            fileInputRef.current?.click();
        }
    }));

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const url = URL.createObjectURL(file);
        setImageURL(url);

        barcodeReader.decodeFromImageUrl(url)
            .then((result) => {
                const scannedCode = result.getText();
                setBarcode(scannedCode);
                fetchProduct(scannedCode);
                console.log(`barcode is, ${scannedCode}`);
            })
            .catch((error) => {
                console.error("Failed to decode barcode:", error);
                setError("Cannot read barcode. Please try another image");
            });
    };

    const fetchProduct = async (code) => {
        try {
            const result = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json?lc=en`);
            const data = await result.json();

            if (data.status === 1) {
                setProduct(data.product);
                setError("");
            } else {
                setProduct(null);
                setError("Product not found");
            }
        } catch (error) {
            console.error("API error:", error);
            setError("Failed to fetch product data");
        }
    };

    return (
        <div>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
            />

            {imageURL && (
                <div className={styles.ScannedFoodContainer}>
                    <div className={styles.ScannedFood}>
                        <button className={styles.closeButton} onClick={onClose}>
                            <img src={exitButton} alt="Exit button" className={styles.exitImage} />
                        </button>

                        {error && <p className={styles.errorText}>{error}</p>}

                        {product && (
                            <div className={styles.productInfo}>
                                <h1 className={styles.productName}>{product.product_name}</h1>
                                <p>Brand: {product.brand}</p>
                                {barcode && <p className={styles.barcodeText}>Scanned Barcode: {barcode}</p>}
                                <p>Calories: {product.nutriments["energy-kcal"]}</p>
                                <p>Allergens: {product.allergens || "None listed"}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
});

export default BarcodeScan;
