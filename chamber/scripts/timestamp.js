const date = new Date();

//timestamp for the form
const timestamp = document.querySelector("#timestamp");

timestamp.setAttribute("value", `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()} ${date.getHours()}:${date.getMinutes()}`);