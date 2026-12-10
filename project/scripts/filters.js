import { connectAPI, displayMeals } from "./mealdb.mjs";

const filters = document.querySelector("#filters");
let numberRecipes = 10;

//Default selectedCategory
let selectedCategory = "Beef";


//First we get all the categories
async function getCategories() {
    const url_categories = "https://www.themealdb.com/api/json/v1/1/categories.php";
    const data = await connectAPI(url_categories);

    //Creates a select element where each option is a category
    createFilters(data.categories);
}


//Each category is added in a selec element
function createFilters(categories) {
    const label = document.createElement("label");
    const selection = document.createElement("select");

    for (let i = 0; i < categories.length; i++) {
        const option = document.createElement("option");
        option.textContent = categories[i].strCategory;
        selection.appendChild(option);
    }
    label.textContent = "Categories"
    label.appendChild(selection)
    filters.appendChild(label);

    const selectButton = document.createElement("button");
    selectButton.textContent = "Select Category";
    filters.appendChild(selectButton);

    //The button to show the recipes according to the selected category
    selectButton.addEventListener("click", () => {
        setNumberRecipes(10);
        if (!document.querySelector("#less")) {
            const lessRecipesButton = document.createElement("button");
            lessRecipesButton.textContent = "Up to 10 recipes";
            lessRecipesButton.setAttribute("id", "less");
            filters.appendChild(lessRecipesButton);
        }

        if (!document.querySelector("#more")) {
            const moreRecipesButton = document.createElement("button");
            moreRecipesButton.textContent = "Up to 50 recipes";
            moreRecipesButton.setAttribute("id", "more");
            filters.appendChild(moreRecipesButton);
        }

        if (!document.querySelector("#all")) {
            const allRecipesButton = document.createElement("button");
            allRecipesButton.textContent = "All recipes";
            allRecipesButton.setAttribute("id", "all");
            filters.appendChild(allRecipesButton);
        }


        //For each category, if it is selected, then it displays the recipes of that category
        for (let i = 0; i < selection.length; i++) {
            if (selection[i].selected) {
                selectedCategory = selection[i].textContent;
                console.log(selectedCategory);
                displayRecipes(selectedCategory)

                document.getElementById("less").addEventListener("click", () => {
                    setNumberRecipes(10);
                    displayRecipes(selectedCategory);
                    document.getElementById("less").classList.add("active");
                    document.getElementById("more").classList.remove("active");
                    document.getElementById("all").classList.remove("active");
                });

                document.getElementById("more").addEventListener("click", () => {
                    setNumberRecipes(50);
                    displayRecipes(selectedCategory);
                    document.getElementById("more").classList.add("active");
                    document.getElementById("all").classList.remove("active");
                    document.getElementById("less").classList.remove("active");
                });

                document.getElementById("all").addEventListener("click", () => {
                    setNumberRecipes(150);
                    displayRecipes(selectedCategory);
                    document.getElementById("all").classList.add("active");
                    document.getElementById("less").classList.remove("active");
                    document.getElementById("more").classList.remove("active");
                });

            }
        }
    });

}

function setNumberRecipes(totalNumberRecipes) {
    numberRecipes = totalNumberRecipes
}

function getNumberRecipes() {
    return numberRecipes;
}

//Function to display the recipes of the selected category
async function displayRecipes(selectedCategory) {
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`;
    const data = await connectAPI(url)

    const recipeSection = document.querySelector("#recipes");
    recipeSection.innerHTML = "<h2>Recipes</h2>";

    const n = getNumberRecipes();
    //Shows n number of recipes
    //If n is grater than data.meals.length, then it displays all the elements in data.meals.lenght
    if (n < data.meals.length) {
        for (let i = 0; i < n; i++) {
            displayMeals(data.meals[i], "#recipes");
        }
    } else {
        for (let i = 0; i < data.meals.length; i++) {
            displayMeals(data.meals[i], "#recipes");
        }
    }

}

displayRecipes(selectedCategory);
getCategories();