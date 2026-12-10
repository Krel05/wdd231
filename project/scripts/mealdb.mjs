export async function connectAPI(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Requested failed with status: ${response.status}`);
        } else {
            return await response.json();
        }
    } catch (error) {
        console.error(error)
    }
}

//Function to display the details of a specific recipe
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

//Function to get the json data of a specific recipe (ingredients, links, etc)
async function getFullDetails(meal) {
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`;

    const data = await connectAPI(url);
    displayDetails(data.meals);
}

//Function to create the cards and display the selected random meals
export function displayMeals(meal, selector) {

    const mealsSection = document.querySelector(selector);

    const mealCard = document.createElement("div");
    const title = document.createElement("h3");
    const img = document.createElement("img");
    const country = document.createElement("p");
    const fullRecipeButton = document.createElement("button");

    title.textContent = meal.strMeal;

    img.setAttribute("src", meal.strMealThumb);
    img.setAttribute("alt", "Meal image");
    img.setAttribute("width", "100");
    img.setAttribute("height", "50");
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