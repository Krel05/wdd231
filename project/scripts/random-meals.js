import { connectAPI } from "./connect-api.mjs";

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
        displayMeals(meal);
    })
}

//We get the full recipe for a specific meal
async function getFullDetails(meal) {
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`;

    const data = await connectAPI(url);
    displayDetails(data.meals);
}

//Function to create the cards and display the selected random meals
function displayMeals(meal) {

    const mealsSection = document.querySelector("#meals");

    const mealCard = document.createElement("div");
    const title = document.createElement("h3");
    const img = document.createElement("img");
    const country = document.createElement("p");
    const fullRecipeButton = document.createElement("button");

    title.textContent = meal.strMeal;

    img.setAttribute("src", meal.strMealThumb);
    img.setAttribute("alt", "Meal image");
    img.setAttribute("width", 100);
    img.setAttribute("height", 50);
    img.setAttribute("loading", "lazy");

    country.textContent = `Country: ${meal.strCountry}`;

    fullRecipeButton.textContent = "Full Recipe";
    fullRecipeButton.addEventListener("click", () => {
        getFullDetails(meal);
    })

    mealCard.appendChild(title);
    mealCard.appendChild(img);
    mealCard.appendChild(country);
    mealCard.appendChild(fullRecipeButton);

    mealsSection.appendChild(mealCard);

}

//In a modal, display ingredients and a link to read the instructions.
function displayDetails(meal) {
    const dialog = document.querySelector("#fullDetails");
    dialog.textContent = "";

    const recipe = meal[0];

    //Recipe title
    const recipeTitle = document.createElement("h3");
    recipeTitle.textContent = recipe.strMeal;
    dialog.appendChild(recipeTitle);

    //Ingredients
    const ingredients = getIngredients(recipe);
    ingredients.forEach(ingredient => {
        const ing = document.createElement("p");
        ing.textContent = ingredient;
        dialog.appendChild(ing);
    })

    //Link to the instructions
    const recipeSource = document.createElement("a");
    recipeSource.setAttribute("href", recipe.strSource);
    recipeSource.setAttribute("target", "_blank");
    recipeSource.setAttribute("rel", "noopener noreferrer");
    recipeSource.textContent = "Read the instructions here!";
    dialog.appendChild(recipeSource);

    //Close button
    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";
    closeButton.addEventListener("click", () => {
        dialog.close();
    })
    dialog.appendChild(closeButton);

    dialog.showModal();
}

//From a specific recipe, get the ingredients with their measures
//Return an array of strings of masures followed by the ingredient
function getIngredients(recipe) {
    let ingredients = [];
    let ingredient = "";

    for (let i = 0; i < 20; i++) {
        const ing = `strIngredient${i + 1}`;
        const measure = `strMeasure${i + 1}`;
        if (recipe[ing] !== "" && recipe[ing] !== null) {
            ingredient = `${recipe[measure]} ${recipe[ing]}`;
            ingredients.push(ingredient);
        }
    }

    return ingredients;
}

getMeals();