const getString = window.location.search;
const info = new URLSearchParams(getString);

document.querySelector("#details").innerHTML = `
    <p>Name: ${info.get("first")} ${info.get("last")}</p>
    <p>Email Address: ${info.get("email")}</p>
    <p>Recipe Name: ${info.get("recipe")}</p>
    <p>Ingredients: ${info.get("ingredients")}</p>
    <p>Instructions: ${info.get("instructions")}</p>
`

const recipe = [{ "recipe": info.get("recipe") }, { "ingredients": info.get("ingredients") }, { "instructions": info.get("instructions") }];

localStorage.setItem("recipe", JSON.stringify(recipe));

console.log();