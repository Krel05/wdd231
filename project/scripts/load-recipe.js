let recipe = "";

//First, we check if there's something in local storage
if (localStorage.getItem("recipe") != undefined && localStorage.getItem("recipe") != "") {
    recipe = JSON.parse(localStorage.getItem("recipe"))
}

const div = document.querySelector("#savedRecipe");

//If there's something in local storage, then we display the recipe
if (recipe != "" && recipe != null && recipe != undefined) {
    displayRecipe(recipe);
} else { //Else, we display the following text
    div.textContent = "Your recipe will appear here!";
}

//Function to display saved recipe from local storage
function displayRecipe(savedRecipe) {
    const title = document.createElement("h2");
    const recipe = document.createElement("h3");
    const ingredients = document.createElement("p");
    const instructions = document.createElement("p");

    title.textContent = "Your last recommended recipe";

    recipe.textContent = savedRecipe[0].recipe;

    ingredients.textContent = savedRecipe[1].ingredients;

    instructions.textContent = savedRecipe[2].instructions;

    div.appendChild(title);
    div.appendChild(recipe);
    div.appendChild(ingredients);
    div.appendChild(instructions);
}