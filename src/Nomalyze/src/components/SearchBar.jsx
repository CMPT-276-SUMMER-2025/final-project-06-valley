import React, { useState, useEffect, useRef } from 'react'
import Search from "../assets/AddFoodMenu/SearchBar.png"
import styles from "../styles/SearchBar.module.css"
import AddButton from "../assets/AddFoodMenu/AddButton.png"
import AddFoodForm from "./AddFoodForm"

export default function SearchBar({ mealPlanName, day, mealType }) {
    const [input, setInput] = useState("");
    const [results, setResults] = useState([]);
    const [showForm, setShowForm] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    
    // Cache for storing previous search results
    const cacheRef = useRef(new Map());
    // Ref to store the current abort controller for request cancellation
    const abortControllerRef = useRef(null);
    // Ref to store the debounce timeout
    const debounceTimeoutRef = useRef(null);

    const fetchData = async (value) => {
        // Don't search for very short inputs
        if (!value || value.length < 2) {
            setResults([]);
            setIsLoading(false);
            return;
        }

        // Check cache first
        const normalizedValue = value.toLowerCase().trim();
        if (cacheRef.current.has(normalizedValue)) {
            setResults(cacheRef.current.get(normalizedValue));
            setIsLoading(false);
            return;
        }

        // Cancel previous request if it exists
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create new abort controller for this request
        abortControllerRef.current = new AbortController();
        
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(value)}&search_simple=1&action=process&json=1&page_size=10`,
                { 
                    signal: abortControllerRef.current.signal,
                    // Add timeout
                    headers: {
                        'Accept': 'application/json',
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const json = await response.json();
            
            if (json.products) {
                // Filter out products with no name or very basic info
                const filteredResults = json.products.filter(product => 
                    product.product_name && 
                    product.product_name.trim().length > 0
                ).slice(0, 10); // Limit to 10 results for better performance

                setResults(filteredResults);
                
                // Cache the results
                cacheRef.current.set(normalizedValue, filteredResults);
                
                // Limit cache size to prevent memory leaks
                if (cacheRef.current.size > 50) {
                    const firstKey = cacheRef.current.keys().next().value;
                    cacheRef.current.delete(firstKey);
                }
            } else {
                setResults([]);
            }
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.error('Search error:', err);
                setError('Search failed. Please try again.');
                setResults([]);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (value) => {
        setInput(value);
        setError(null);

        // Clear previous debounce timeout
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }

        // If input is empty, clear results immediately
        if (!value.trim()) {
            setResults([]);
            setIsLoading(false);
            return;
        }

        // Set loading state immediately for better UX
        if (value.length >= 2) {
            setIsLoading(true);
        }

        // Debounce the search - wait 300ms after user stops typing
        debounceTimeoutRef.current = setTimeout(() => {
            fetchData(value.trim());
        }, 300);
    };

    // Cleanup timeouts and abort controllers on unmount
    useEffect(() => {
        return () => {
            if (debounceTimeoutRef.current) {
                clearTimeout(debounceTimeoutRef.current);
            }
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    return (
        <>
            <div className={styles.searchContainer}>  
                <img className={styles.image} src={Search} alt="search bar magnifying glass"/>
                <input 
                    className={styles.searchbar} 
                    placeholder="Search for a food (min 2 characters)" 
                    value={input} 
                    onChange={(e) => handleChange(e.target.value)} 
                />
            </div>

            {!showForm && (
                <div className={styles.resultsContainer}>
                    {/* Loading indicator */}
                    {isLoading && input.length >= 2 && (
                        <div className={styles.loadingContainer}>
                            <p>Searching...</p>
                        </div>
                    )}

                    {/* Error message */}
                    {error && (
                        <div className={styles.errorContainer}>
                            <p>{error}</p>
                        </div>
                    )}

                    {/* No results message */}
                    {!isLoading && input.length >= 2 && results.length === 0 && !error && (
                        <div className={styles.noResultsContainer}>
                            <p>No products found. Try a different search term.</p>
                        </div>
                    )}

                    {/* Search results */}
                    {!isLoading && input.length >= 2 && results.length > 0 && (
                        results.map((result, index) => (
                            <div key={`${result.code || index}-${result.product_name}`} className={styles.resultContainer}>
                                <div className={styles.result}>
                                    <p className={styles.resultProduct}>
                                        {result.product_name || "Unknown Product"}
                                    </p>
                                    <p className={styles.resultBrand}>
                                        {result.brands || "Unknown Brand"}
                                    </p>
                                </div>
                                <div>
                                    {(result.image_front_url || result.image_thumb_url) && (
                                        <img 
                                            src={result.image_front_url || result.image_thumb_url} 
                                            alt={result.product_name} 
                                            width="100"
                                            loading="lazy" // Lazy load images for better performance
                                            onError={(e) => {
                                                e.target.style.display = 'none'; // Hide broken images
                                            }}
                                        />
                                    )}
                                </div>
                                <button 
                                    className={styles.resultButton} 
                                    onClick={() => setShowForm(result)}
                                    aria-label={`Add ${result.product_name} to meal plan`}
                                >
                                    <img className={styles.resultAdd} src={AddButton} alt="Add to meal plan"/>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}
           
            {showForm && (
                <AddFoodForm 
                    className={styles.addfood} 
                    foodItem={showForm} 
                    day={day} 
                    mealType={mealType}
                    mealPlanName={mealPlanName} 
                    onAdded={() => setShowForm(null)} 
                    onClose={() => setShowForm(null)}
                />
            )}
        </>
    );
}