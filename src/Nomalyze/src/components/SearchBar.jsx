import React, { useState } from "react";
import Search from "../assets/AddFoodMenu/SearchBar.png";
import styles from "../styles/SearchBar.module.css";
import AddButton from "../assets/AddFoodMenu/AddButton.png";
import AddFoodForm from "./AddFoodForm";

export default function SearchBar ({ mealPlanName, day, mealType }) 
{
    
    const [input, setInput] = useState("");
    const [results, setResults] = useState([]);
    const [showForm, setShowForm] = useState(null);

    const fetchData = (value) => 
    {
        fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(value)}&search_simple=1&action=process&json=1`)
            .then((response) => response.json())
            .then((json) => 
            {
                if (json.products) 
                {
                    setResults(json.products);
                };
            });
        
    };

    const handleChange = (value) => 
    {
        setInput(value);
        fetchData(value);
    };

    return (
        <>
            <div className={styles.searchContainer}>  
                <img className={styles.image} src={Search} alt="search bar magnifying glass"/>
                <input className={styles.searchbar} placeholder="Search for a food" 
                    value={input} 
                    onChange={(e) => handleChange(e.target.value)} 
                />
            </div>

            {!showForm && (
                <div className={styles.resultsContainer}>
                    {input.length >0 && results.length > 0 && (results.map((result, index) => (
                        <div key={index} className={styles.resultContainer}>
                            <div className={styles.result}>
                                <p className={styles.resultProduct}>{result.product_name || "Unknown Product"}</p>
                                <p className={styles.resultBrand}>{result.brands || "Unknown Brand"}</p>
                            </div>
                            <div>
                                <p>
                                    {(result.image_front__url || result.image_thumb_url) && (
                                        <img src={result.image_front_url || result.image_thumb_url} alt={result.product_name} width="100"/> )}
                                </p>
                            </div>
                            <button className={styles.resultButton} onClick={() => setShowForm(result)}>
                                <img className = {styles.resultAdd} src={AddButton} alt=""/>
                            </button>
                        </div>
                    ))
                    )}
                </div>
            )}
           
            {showForm && (
                <AddFoodForm 
                    className={styles.addfood} 
                    foodItem={showForm} day={day} 
                    mealType={mealType}
                    mealPlanName={mealPlanName} 
                    onAdded={() => setShowForm(null)} 
                    onClose={() => setShowForm(null)}/>
                
            )}
        </>
    );
}