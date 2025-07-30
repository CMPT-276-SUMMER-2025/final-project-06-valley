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

