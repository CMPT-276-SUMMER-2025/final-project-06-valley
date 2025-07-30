import React from "react" 
import {useState} from "react"
import styles from "../styles/MealGenerator.module.css"
import { GoogleGenerativeAI } from '@google/generative-ai';
import plusSign from "../assets/YourMealPlans/plusSign.png"


export default function MealGenerator() {

    const [mealPlan, setMealPlan] = useState("");
    const [show, setShow] = useState(null);
    const [userInput, setUserInput] = useState("")

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    
    const getModel = () => {
    if (!genAI) return null;
    try {
        return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    } catch (error) {
        return genAI.getGenerativeModel({ model: "gemini-pro" });
    }
    };

    const model = getModel();

    

    const handleInputChange = (e) => setUserInput(e.target.value);

    /*const onSubmit = async(userInput) => {
        try {
            const prompt = `You are an expert on nutrition and have experience with creating
            a meal plan based on the users personal goals, physical attributes, budget, and any other
            additional information the user decides to add. 
            
            Rules: 
            - Only return a JSON string file without additional text.
            - Follow the following JSON string file:
            `
        }
    }*/

    return (
        <>
            <div className={styles.mealgenContainer}>
                <button className={styles.mealgenButton} onClick={()=> setShow(true)}>
                    <span>Generate a Meal Plan</span> 
                    <img className={styles.plus} src={plusSign} alt="plus sign"></img>
                </button>
            </div>

            {show && (
                <>
                    <div className={styles.overlay}></div>
                    <div className={styles.popupContainer}>
                        <h1 className={styles.title}>Help Us Create Your Custom Meal Plan</h1>
                        <p className={styles.description}>
                            Tell us about your current eating habits, health goals, 
                            and any dietary restrictions you may have. The more details you provide, 
                            the more personalized your meal plan will be! 
                        </p>
                        <textarea className={styles.input} placeholder="Begin your journey right here, right now," value={userInput} onChange={handleInputChange}/>
                        <div className={styles.button2Container}>
                            <button className={styles.button2} onClick={onSubmit}>Generate</button>
                            <button className={styles.button2} onClick = {() => setShow(null)}>Cancel</button>
                        </div>
                    </div>
                </>
            )}

            
        </>
    )
}