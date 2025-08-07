import React, { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import styles from "../styles/BarcodeScan.module.css";
import exitButton from "../assets/AddFoodMenu/exit.png";
import AddFoodForm from './AddFoodForm';

/**
 * BarcodeScan Component
 * 
 * A component that handles barcode scanning from uploaded images to identify food products.
 * Uses ZXing library for barcode reading and OpenFoodFacts API for product information.
 * Supports forward ref pattern to allow parent components to trigger file dialog.
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onClose - Callback function to close the scanner
 * @param {string} props.mealPlanName - Name of the meal plan for adding scanned items
 * @param {string} props.day - Day of the week for meal planning
 * @param {string} props.mealType - Type of meal (Breakfast, Lunch, Dinner, Snack)
 * @param {React.Ref} ref - Forward ref for parent component access
 * 
 * @returns {JSX.Element} The BarcodeScan component
 */
const BarcodeScan = forwardRef(({ onClose, mealPlanName, day, mealType }, ref) => {
    // Initialize barcode reader instance from ZXing library
    const barcodeReader = new BrowserMultiFormatReader();
    
    // State for storing the uploaded image URL for display
    const [imageURL, setImageURL] = useState(null);
    
    // State for storing the decoded barcode string
    const [barcode, setBarcode] = useState("");
    
    // State for storing product information from OpenFoodFacts API
    const [product, setProduct] = useState(null);
    
    // State for error messages during scanning or API calls
    const [error, setError] = useState("");
    
    // Reference to the hidden file input element
    const fileInputRef = useRef(null);
    
    // State to control AddFoodForm visibility
    const [showForm, setShowForm] = useState(null);

    /**
     * Exposes methods to parent components through forward ref
     * Allows parent to programmatically trigger file dialog
     */
    useImperativeHandle(ref, () => ({
        /**
         * Opens the file dialog for image selection
         */
        openFileDialog: () => {
            fileInputRef.current?.click();
        }
    }));

    /**
     * Handles image file upload and barcode decoding
     * Creates object URL, processes image through ZXing, and fetches product data
     * 
     * @param {Event} e - File input change event
     */
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Create object URL for image display
        const url = URL.createObjectURL(file);
        setImageURL(url);

        // Attempt to decode barcode from the uploaded image
        barcodeReader.decodeFromImageUrl(url)
            .then((result) => {
                // Extract barcode text from result
                const scannedCode = result.getText();
                setBarcode(scannedCode);
                
                // Fetch product information using the decoded barcode
                fetchProduct(scannedCode);
            })
            .catch((error) => {
                // Handle barcode reading failures
                setError("Cannot read barcode! Please try another image");
            });
    };

    /**
     * Fetches product information from OpenFoodFacts API using barcode
     * 
     * @param {string} code - The barcode string to search for
     */
    const fetchProduct = async (code) => {
        try {
            // Call OpenFoodFacts API with barcode parameter
            const result = await fetch(`https://world.openfoodfacts.org/api/v0/product/${code}.json?lc=en`);
            const data = await result.json();

            // Check if product was found successfully
            if (data.status === 1) {
                setProduct(data.product);
                setError(""); // Clear any previous errors
            } else {
                setProduct(null);
                setError("Product not found");
            }
        } catch (error) {
            // Handle network or API errors
            setError("Failed to fetch product data");
        }
    };

    /**
     * Closes the scanner and resets file input
     * Cleans up by clearing the file input value and calling parent close callback
     */
    const closeAndReset = () => {
        // Clear file input to allow re-selecting the same file
        if (fileInputRef.current) {
            fileInputRef.current.value = null;
        }
        onClose();
    }
    
    return (
        <div>
            {/* Hidden file input for image selection */}
            <input
                data-testid="file-input"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                    // Handle case where user cancels file selection
                    if (e.target.files.length === 0) {
                        closeAndReset(); 
                        return;
                    } 
                    // Process the selected image
                    handleImageUpload(e);
                }}
                style={{ display: 'none' }}
            />

            {/* Display scanned product information when image is uploaded */}
            {imageURL && (
                <div className={styles.ScannedFoodContainer}>
                    <div className={styles.ScannedFood}>
                        {/* Header with close button */}
                        <div className={styles.exitRow}>
                            <button className={styles.closeButton} onClick={closeAndReset}>
                                <img src={exitButton} alt="Exit button" className={styles.exitImage} />
                            </button>
                        </div>

                        {/* Display error messages if any */}
                        {error && <p className={styles.errorText}>{error}</p>}

                        {/* Display product information if successfully fetched */}
                        {product && (
                            <>
                                <div className={styles.productInfo}>
                                    {/* Product details section */}
                                    <div>
                                        <h1 className={styles.productName}>{product.product_name}</h1>
                                        <p>Brand: {product.brand || "Unknown"}</p>
                                        {barcode && <p className={styles.barcodeText}>Scanned Barcode: {barcode}</p>}
                                        <p>Calories per 100 gram: {product.nutriments["energy-kcal"]}</p>
                                        <p>Allergens: {product.allergens || "None listed"}</p>
                                    </div>
                                    {/* Product image display */}
                                    <div>
                                        {(product.image_front__url || product.image_thumb_url) && (
                                            <img 
                                                src={product.image_front_url || product.image_thumb_url} 
                                                alt={product.product_name} 
                                                width="100"
                                            />
                                        )}
                                    </div>
                                </div>

                                {/* Action button to add product to meal plan */}
                                <div className={styles.buttonContainer}>
                                    <button 
                                        className={styles.addButton} 
                                        onClick={() => setShowForm(product)}
                                    >
                                        Add to Meal Plan
                                    </button>
                                </div>
                            </>
                        )}

                        {/* Conditionally render AddFoodForm when product is selected */}
                        {showForm && (
                            <AddFoodForm 
                                foodItem={showForm} 
                                mealPlanName={mealPlanName} 
                                day={day} 
                                mealType={mealType} 
                                onAdded={() => setShowForm(null)} 
                                onClose={() => setShowForm(null)}
                            />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
});

export default BarcodeScan;