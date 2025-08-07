export function calculateCalories(nutriments, amount) {
    const base = nutriments?.["energy-kcal"] || 0;
    return (amount/100) * base; 
}

export function calculateCarohydrates(nutriments, amount) {
    const base = nutriments?.["carbohydrates_100g"] || 0;
    return (amount/100) * base;
}

export function calculateSugar(nutriments, amount) {
    const base = nutriments?.["sugars_100g"] || 0;
    return (amount/100) * base;
}

export function calculateFat(nutriments, amount) {
    const base = nutriments?.["fat_100g"] || 0;
    return (amount/100) * base;
}

export function calculateSodium(nutriments, amount) {
    const base = nutriments?.["sodium_100g"] || 0;
    return (amount/100) * base;
}

export function calculateProtein(nutriments, amount) {
    const base = nutriments?.["proteins_100g"] || 0;
    return (amount/100) * base;
}

export function addFoodToMealPlan({ foodItem, mealPlanName, day, mealType, amount }) {
    const roundToTwo = (num) => Math.round(num * 100) / 100;
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) {
        throw new Error("Invalid amount");
    }

    if (!mealPlanName) {
        throw new Error("Meal plan name is not set");
    }

    if (!day) {
        throw new Error("Day is not selected");
    }

    if (!mealType) {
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

    const historyFood = {
        product_name: foodItem.product_name || "Unknown",
        nutriments: {
            "energy-kcal": foodItem.nutriments?.["energy-kcal"] || 0,
            "proteins_100g": foodItem.nutriments?.["proteins_100g"] || 0,
            "sodium_100g": foodItem.nutriments?.["sodium_100g"] || 0,
            "sugars_100g": foodItem.nutriments?.["sugars_100g"] || 0,
            "carbohydrates_100g": foodItem.nutriments?.["carbohydrates_100g"] || 0,
            "fat_100g": foodItem.nutriments?.["fat_100g"] || 0,
        },
        image_url: foodItem.image_url || null,
        brands: foodItem.brands || null
    };

    const allmealPlansJSON = localStorage.getItem("MealPlans");
    const allmealPlans = allmealPlansJSON ? JSON.parse(allmealPlansJSON) : {};

    if (!allmealPlans[mealPlanName]) {
        allmealPlans[mealPlanName] = {
            name: mealPlanName,
        };
    }

    const mealPlan = allmealPlans[mealPlanName];

    if (!mealPlan[day]) {
        mealPlan[day] = {};
    }

    if (!mealPlan[day][mealType]) {
        mealPlan[day][mealType] = { items: [] };
    }

    const existingItemIndex = mealPlan[day][mealType].items.findIndex(
        item => item.product_name === newFood.product_name
    );

    if (existingItemIndex !== -1) {
        const sameItem = mealPlan[day][mealType].items[existingItemIndex]
        const currentAmount = parseFloat(sameItem.amount)
        const updatedAmount = currentAmount + parsedAmount
        
        mealPlan[day][mealType].items[existingItemIndex] = {
            product_name: foodItem.product_name || "Unknown",
            amount: `${updatedAmount}g`,
            calories: roundToTwo(calculateCalories(foodItem.nutriments, updatedAmount)),
            protein: roundToTwo(calculateProtein(foodItem.nutriments, updatedAmount)),
            sodium: roundToTwo(calculateSodium(foodItem.nutriments, updatedAmount)),
            sugar: roundToTwo(calculateSugar(foodItem.nutriments, updatedAmount)),
            carbs: roundToTwo(calculateCarohydrates(foodItem.nutriments, updatedAmount)),
            fat: roundToTwo(calculateFat(foodItem.nutriments, updatedAmount)),
        };
    } else {
        mealPlan[day][mealType].items.push(newFood);
    }

    localStorage.setItem("MealPlans", JSON.stringify(allmealPlans));

    window.dispatchEvent(new CustomEvent('mealPlanUpdated'));

    let history = JSON.parse(localStorage.getItem("History")) || [];

    const normalizedProductName = (historyFood.product_name || "").trim().toLowerCase();
    
    const existingHistoryIndex = history.findIndex(item => {
        const existingNormalizedName = (item.product_name || "").trim().toLowerCase();
        return existingNormalizedName === normalizedProductName;
    });

    if (existingHistoryIndex !== -1) {
        // If item already exists, move it to the front (most recent)
        const existingItem = history[existingHistoryIndex];
        history.splice(existingHistoryIndex, 1);
        history.unshift(existingItem);
    } else {
        // If item doesn't exist, add it to the front
        history.unshift(historyFood);
    }

    // Keep only the 5 most recent items
    if (history.length > 5) {
        history = history.slice(0, 5);
    }

    localStorage.setItem("History", JSON.stringify(history));

    return newFood;
}