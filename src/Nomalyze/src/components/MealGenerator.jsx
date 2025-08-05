import React from "react"; 
import { useState } from "react";
import styles from "../styles/MealGenerator.module.css";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ClipLoader } from "react-spinners";
import plusSign from "../assets/YourMealPlans/plusSign.png";
import { getApiKey } from "../utils/api";


export default function MealGenerator() 
{

    const [show, setShow] = useState(null);
    const [userInput, setUserInput] = useState("");
    const [planName, setPlanName] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [duplicate, setDuplicate] = useState(null);
    

    const apiKey = getApiKey();
    const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
    
    const getModel = () => 
    {
        if (!genAI) return null;
        try 
        {
            return genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        }
        catch (error) 
        {
            return genAI.getGenerativeModel({ model: "gemini-pro" });
        }
    };

    const model = getModel();
    
    function DuplicateWarning({ onClose }) 
    {
        React.useEffect(() => 
        {
            const timer = setTimeout(() => 
            {
                onClose();
            }, 3000); // hides after 3 seconds

            return () => clearTimeout(timer);
        }, [onClose]);

        return (
            <div data-testid = "duplicate-warning" className={styles.duplicateContainer}>
                <h1 className={styles.warn}>This name is already in use! Please try another name</h1>
            </div>
        );
    }

    
    const handleInputChange = (e) => setUserInput(e.target.value);

    const handleNameChange = (e) => setPlanName(e.target.value);

    const onSubmit = async() => 
    {
        const allMealPlansJSON = localStorage.getItem("MealPlans");
        const allMealPlans = allMealPlansJSON ? JSON.parse(allMealPlansJSON) : {};

        if (allMealPlans[planName]) 
        {
            setDuplicate(true);
            return;
        }

        setIsLoading(true);
        try 
        {
            const prompt = `You are a nutrition assistant generating meal plans.
                Format your response as a JSON object containing a meal plan with:
                - name (string) — the name of the meal plan.
                - day (string) — the day of the week
                - mealType (string) — one of: "Breakfast", "Lunch", "Dinner", or "Snack"
                - items (array of food items)

                Each food item should include:
                - product_name (string)
                - amount (e.g., "150g")
                - calories (number, rounded to 2 decimal places)
                - protein, carbs, sugars, fat, sodium — (number, 2 decimal places)

                All nutritional values must follow the Open Food Facts format (per 100g scaled to the amount). Here's an example item:

                {
                    "name": "HealthyBalancePlan",
                    "Monday": {
                        "Breakfast": {
                        "items": [
                            {
                            "product_name": "Oatmeal",
                            "amount": "100g",
                            "calories": 68.20,
                            "protein": 2.40,
                            "carbs": 12.00,
                            "sugars": 0.50,
                            "fat": 1.40,
                            "sodium": 0.00
                            },
                            {
                            "product_name": "Banana",
                            "amount": "120g",
                            "calories": 105.00,
                            "protein": 1.29,
                            "carbs": 27.00,
                            "sugars": 14.40,
                            "fat": 0.33,
                            "sodium": 0.01
                            }
                        ]
                        },
                        "Lunch": {
                        "items": [
                            {
                            "product_name": "Grilled Chicken Breast",
                            "amount": "150g",
                            "calories": 165.50,
                            "protein": 31.00,
                            "carbs": 0.00,
                            "sugars": 0.00,
                            "fat": 3.60,
                            "sodium": 0.74
                            },
                            {
                            "product_name": "Brown Rice",
                            "amount": "100g",
                            "calories": 111.00,
                            "protein": 2.60,
                            "carbs": 23.00,
                            "sugars": 0.40,
                            "fat": 0.90,
                            "sodium": 0.01
                            }
                        ]
                        },
                        "Dinner": {
                        "items": [
                            {
                            "product_name": "Steamed Broccoli",
                            "amount": "85g",
                            "calories": 29.00,
                            "protein": 2.50,
                            "carbs": 6.00,
                            "sugars": 1.40,
                            "fat": 0.30,
                            "sodium": 0.04
                            }
                        ]
                        },
                        "Snack": {
                        "items": [
                            {
                            "product_name": "Greek Yogurt",
                            "amount": "150g",
                            "calories": 100.00,
                            "protein": 17.30,
                            "carbs": 6.10,
                            "sugars": 6.00,
                            "fat": 0.70,
                            "sodium": 0.05
                            }
                        ]
                        }
                    },
                    "Tuesday": {
                        "Breakfast": {
                        "items": [
                            {
                            "product_name": "Scrambled Eggs",
                            "amount": "120g",
                            "calories": 150.00,
                            "protein": 12.50,
                            "carbs": 1.50,
                            "sugars": 1.00,
                            "fat": 10.00,
                            "sodium": 0.30
                            }
                        ]
                        },
                        "Lunch": {
                        "items": [
                            {
                            "product_name": "Turkey Sandwich",
                            "amount": "200g",
                            "calories": 350.00,
                            "protein": 25.00,
                            "carbs": 35.00,
                            "sugars": 5.00,
                            "fat": 8.00,
                            "sodium": 1.20
                            }
                        ]
                        },
                        "Dinner": {
                        "items": []
                        },
                        "Snack": {
                        "items": []
                        }
                    }
                    /* Additional days like Wednesday, Thursday... can follow the same structure */
                }

                You must have a minimum of breakfast, lunch, and dinner every day from sunday to saturday. snacks are optional. personalize it according to the User message below:
                Only return raw JSON without any markdown formatting, backticks, or code block. Just the JSON object. Use ${planName} for the name of the meal plan. Do not alter the name of the
                meal plan. If the name has spaces, include the spaces. Calories and other nutrition information should be rounded to two decimals.
                User message: ${userInput}`;
            
            
            const result = await model.generateContent(prompt);
            const responseText = await result.response.text();
            
            let cleanedResponse = responseText.replace(/```json|```/g, "").trim();
            const parsedMealPlan = JSON.parse(cleanedResponse);
            console.log("AI response", parsedMealPlan);


            // deconstructure
            const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack"];

            days.forEach(day => 
            {
                if (!parsedMealPlan[day]) parsedMealPlan[day] = {};

                mealTypes.forEach(type => 
                {
                    if (!parsedMealPlan[day][type]) 
                    {
                        parsedMealPlan[day][type] = { items:[] };
                    }
                });
            });

            const { name, Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday } = parsedMealPlan;

            if (!allMealPlans[name]) 
            {
                allMealPlans[name] = {
                    name,
                    Sunday,
                    Monday,
                    Tuesday,
                    Wednesday,
                    Thursday,
                    Friday,
                    Saturday,
                };
            }

            localStorage.setItem("MealPlans", JSON.stringify(allMealPlans));

            // setMealPlan(parsedMealPlan)

        }
        catch (error) 
        {
            console.error(error);
            alert("Unable to generate a meal plan, please try again");
        
        }
        finally 
        {
            setIsLoading(false);
            setShow(false);
            setDuplicate(false);
            window.location.reload();
        }

    };

    return (
        <>
            <div className={styles.mealgenContainer}>
                <button className={styles.mealgenButton} onClick={()=> setShow(true)}>
                    <span>Generate a Meal Plan</span> 
                    <img className={styles.plus} src={plusSign} alt="plus sign" />
                </button>
            </div>

            {show && (
                <>
                    <div className={styles.overlay} onClick={()=> setDuplicate(false)}>
                        <div className={styles.popupContainer} onClick={(e) => e.stopPropagation()}>
                            <h1 className={styles.title}>Help Us Create Your Custom Meal Plan</h1>
                            <p className={styles.description}>
                                Tell us about your current eating habits, health goals, 
                                and any dietary restrictions you may have. The more details you provide, 
                                the more personalized your meal plan will be! 
                            </p>
                            {isLoading && <ClipLoader color="#9dbd9eff" />}
                            <input className={styles.nameInput} placeholder="Enter meal plan name" value={planName} onChange={handleNameChange}/>
                            {duplicate && (
                                <DuplicateWarning onClose={() => setDuplicate(false)}/>
                            )}
                            <textarea className={styles.input} placeholder="Begin your journey right here, right now" value={userInput} onChange={handleInputChange}/>
                            <div className={styles.button2Container}>
                                <button className={styles.button2} onClick={onSubmit}>Generate</button>
                                <button className={styles.button2} onClick = {() => setShow(null)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            
        </>
    );
}