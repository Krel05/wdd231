import { connectAPI, displayMeals } from "./mealdb.mjs";

const url_categories = "https://www.themealdb.com/api/json/v1/1/categories.php";

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//First we fetch the categories
async function getMeals() {
    const data = await connectAPI(url_categories);
    const categories = data.categories.map(category =>
        category.strCategory);
    //We pick a random category
    getRandomMeals(categories);
}

//Function to pick a random category
async function getRandomMeals(categories) {
    const randomCategory = categories[getRandomNumber(0, categories.length - 1)];
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${randomCategory}`;

    const data = await connectAPI(url);
    const randomMeals = [];

    //From the random category, we fill an array with 3 random meals of that category
    for (let i = 0; i < 3; i++) {
        const chosenMeal = data.meals[getRandomNumber(0, data.meals.length - 1)]
        if (randomMeals.includes(chosenMeal)) {
            i--;
        } else {
            randomMeals.push(chosenMeal);
        }
    }

    //Then we create 3 sections for 3 random meals according to the random category
    randomMeals.forEach((meal) => {
        displayMeals(meal, "#meals");
    })
}

getMeals();