
//Api information for macros in ingredientes
const API_KEY_USDA = "CNJhMLJMjnPRD8dm8KM7WFmJWfTDRgcRN6t9PHBC";
const USDA_URL = `https://api.nal.usda.gov/fdc/v1/foods/list?api_key=${API_KEY_USDA}`;


//Api information for recipes with ingredients and images
const MEALDB_URL = "https://www.themealdb.com/api/json/v1/1/random.php";

async function getData() {
    try {
        const response = await fetch(MEALDB_URL);
        if (!response.ok) {
            throw new Error(`Requested failed with status: ${response.status}`);
        } else {
            const data = await response.json();
            console.log(data);
        }
    } catch (error) {
        console.error(error)
    }
}

getData();