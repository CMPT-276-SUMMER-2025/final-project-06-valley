import React, { useState, useEffect, useRef } from 'react'
import Search from "../assets/AddFoodMenu/SearchBar.png"
import styles from "../styles/SearchBar.module.css"
import AddButton from "../assets/AddFoodMenu/AddButton.png"
import AddFoodForm from "./AddFoodForm"

/**
 * SearchBar Component
 * 
 * A comprehensive food search component that integrates with the OpenFoodFacts API.
 * Features include debounced search, caching, request cancellation, error handling,
 * and loading states. Displays search results with product information and allows
 * users to add items to their meal plans.
 * 
 * @param {Object} props - Component props
 * @param {string} props.mealPlanName - Name of the meal plan to add foods to
 * @param {string} props.day - Day of the week for meal planning
 * @param {string} props.mealType - Type of meal (Breakfast, Lunch, Dinner, Snack)
 * 
 * @returns {JSX.Element} The SearchBar component with results and form integration
 */
export default function SearchBar({ mealPlanName, day, mealType }) {
    // State for user input in the search field
    const [input, setInput] = useState("");
    
    // State for storing search results from API
    const [results, setResults] = useState([]);
    
    // State for controlling AddFoodForm modal visibility
    const [showForm, setShowForm] = useState(null);
    
    // State for loading indicator during API requests
    const [isLoading, setIsLoading] = useState(false);
    
    // State for error messages during search failures
    const [error, setError] = useState(null);
    
    // Cache for storing previous search results to improve performance
    const cacheRef = useRef(new Map());
    
    // Reference to store current abort controller for request cancellation
    const abortControllerRef = useRef(null);
    
    // Reference to store debounce timeout for search optimization
    const debounceTimeoutRef = useRef(null);

    /**
     * Fetches food data from OpenFoodFacts API with caching and error handling
     * Implements debouncing, request cancellation, and result filtering
     * 
     * @param {string} value - Search term entered by user
     */
    const fetchData = async (value) => {
        // Don't search for very short inputs to avoid unnecessary API calls
        if (!value || value.length < 2) {
            setResults([]);
            setIsLoading(false);
            return;
        }

        // Check cache first to avoid redundant API calls
        const normalizedValue = value.toLowerCase().trim();
        if (cacheRef.current.has(normalizedValue)) {
            setResults(cacheRef.current.get(normalizedValue));
            setIsLoading(false);
            return;
        }

        // Cancel previous request if it exists to prevent race conditions
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create new abort controller for this request
        abortControllerRef.current = new AbortController();
        
        setIsLoading(true);
        setError(null);

        try {
            // Make API request to OpenFoodFacts with search parameters
            const response = await fetch(
                `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(value)}&search_simple=1&action=process&json=1&page_size=10`,
                { 
                    signal: abortControllerRef.current.signal,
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
                
                // Cache the results for future searches
                cacheRef.current.set(normalizedValue, filteredResults);
                
                // Limit cache size to prevent memory leaks (max 50 entries)
                if (cacheRef.current.size > 50) {
                    const firstKey = cacheRef.current.keys().next().value;
                    cacheRef.current.delete(firstKey);
                }
            } else {
                setResults([]);
            }
        } catch (err) {
            // Don't show error for aborted requests (user typed new query)
            if (err.name !== 'AbortError') {
                setError('Search failed. Please try again.');
                setResults([]);
            }
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handles search input changes with debouncing and immediate feedback
     * Implements intelligent loading states and input validation
     * 
     * @param {string} value - New input value from user
     */
    const handleChange = (value) => {
        setInput(value);
        setError(null);

        // Clear previous debounce timeout to reset the delay
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }

        // If input is empty, clear results immediately
        if (!value.trim()) {
            setResults([]);
            setIsLoading(false);
            return;
        }

        // Set loading state immediately for better UX on longer queries
        if (value.length >= 2) {
            setIsLoading(true);
        }

        // Debounce the search - wait 300ms after user stops typing
        debounceTimeoutRef.current = setTimeout(() => {
            fetchData(value.trim());
        }, 300);
    };

    /**
     * Cleanup effect for timeouts and abort controllers
     * Prevents memory leaks and unwanted API calls after component unmount
     */
    useEffect(() => {
        return () => {
            // Clean up debounce timeout
            if (debounceTimeoutRef.current) {
                clearTimeout(debounceTimeoutRef.current);
            }
            // Cancel any ongoing API requests
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    return (
        <>
            {/* Search input container with icon */}
            <div className={styles.searchContainer}>  
                <img className={styles.image} src={Search} alt="search bar magnifying glass"/>
                <input 
                    className={styles.searchbar} 
                    placeholder="Search for a food" 
                    value={input} 
                    onChange={(e) => handleChange(e.target.value)} 
                />
            </div>

            {/* Results container - only shown when form is not active */}
            {!showForm && (
                <div className={styles.resultsContainer}>
                    {/* Loading indicator for active searches */}
                    {isLoading && input.length >= 2 && (
                        <div className={styles.loadingContainer}>
                            <p>Searching...</p>
                        </div>
                    )}

                    {/* Error message display */}
                    {error && (
                        <div className={styles.errorContainer}>
                            <p>{error}</p>
                        </div>
                    )}

                    {/* No results message for empty search results */}
                    {!isLoading && input.length >= 2 && results.length === 0 && !error && (
                        <div className={styles.noResultsContainer}>
                            <p>No products found. Try a different search term.</p>
                        </div>
                    )}

                    {/* Search results list */}
                    {!isLoading && input.length >= 2 && results.length > 0 && (
                        results.map((result, index) => (
                            <div key={`${result.code || index}-${result.product_name}`} className={styles.resultContainer}>
                                {/* Product information display */}
                                <div className={styles.result}>
                                    <p className={styles.resultProduct}>
                                        {result.product_name || "Unknown Product"}
                                    </p>
                                    <p className={styles.resultBrand}>
                                        {result.brands || "Unknown Brand"}
                                    </p>
                                </div>
                                
                                {/* Product image with lazy loading and error handling */}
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
                                
                                {/* Add to meal plan button */}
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
           
            {/* AddFoodForm modal for selected food items */}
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