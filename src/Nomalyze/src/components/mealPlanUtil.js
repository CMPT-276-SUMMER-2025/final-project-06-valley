export function calculateCalories(nutriments, amount) 
{
    const base = nutriments?.["energy-kcal"] || 0;
    return (amount/100) * base; 
}

export function calculateCarohydrates(nutriments, amount) 
{
    const base = nutriments?.["carbohydrates_100g"] || 0;
    return (amount/100) * base;
}

export function calculateSugar(nutriments, amount) 
{
    const base = nutriments?.["sugars_100g"] || 0;
    return (amount/100) * base;
}

export function calculateFat(nutriments, amount) 
{
    const base = nutriments?.["fat_100g"] || 0;
    return (amount/100) * base;
}

export function calculateSodium(nutriments, amount) 
{
    const base = nutriments?.["sodium_100g"] || 0;
    return (amount/100) * base;
}

export function calculateProtein(nutriments, amount) 
{
    const base = nutriments?.["proteins_100g"] || 0;
    return (amount/100) * base;
}

export function addFoodToMealPlan({ foodItem, mealPlanName, day, mealType, amount }) 
{
    const roundToTwo = (num) => Math.round(num * 100) / 100;
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) 
    {
        throw new Error("Invalid amount");
    }

    if (!mealPlanName) 
    {
        throw new Error("Meal plan name is not set");
    }

    if (!day) 
    {
        throw new Error("Day is not selected");
    }

    if (!mealType) 
    {
        throw new Error("Meal type is not selected");
    }

    const newFood = {
        product_name: foodItem.product_name || "Unknown",
        amount: `${amount}g`,
        calories: roundToTwo(calculateCalories(foodItem.nutriments, parsedAmount)),
        protein: roundToTwo(calculateProtein(foodItem.nutriments, parsedAmount)),
        sodium: roundToTwo(calculateSodium(foodItem.nutriments, parsedAmount)),
        sugar: roundToTwo(calculateSugar(foodItem.nutriments, parsedAmount)),
        carbs: roundToTwo(calculateCarohydrates(foodItem.nutriments, parsedAmount)),
        fat: roundToTwo(calculateFat(foodItem.nutriments, parsedAmount)),
    };

    const allmealPlansJSON = localStorage.getItem("MealPlans");
    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

    if (!allmealPlans[mealPlanName]) 
    {
        allmealPlans[mealPlanName] = {
            name: mealPlanName,
        };
    }

    const mealPlan = allmealPlans[mealPlanName];

    if (!mealPlan[day]) 
    {
        mealPlan[day] = {};
    }

    if (!mealPlan[day][mealType]) 
    {
        mealPlan[day][mealType] = { items: [] };
    }

    mealPlan[day][mealType].items.push(newFood);

    localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));

    window.dispatchEvent(new CustomEvent("mealPlanUpdated"));

    let history = JSON.parse(localStorage.getItem("History")) || [];

    const alreadyExists = history.some(item =>
        item.product_name === newFood.product_name &&
        item.brands === newFood.brands
    );

    // insert recently added item at the start
    if (!alreadyExists) 
    {
        history.unshift(newFood);

        if (history.length > 5) 
        {
            history = history.slice(0,5);
        }

        localStorage.setItem("History", JSON.stringify(history));
        
    }

    return newFood;
}


