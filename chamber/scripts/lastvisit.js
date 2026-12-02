const lastvisit = localStorage.getItem("lastVisit");
const div = document.querySelector("#lastVisit");

const now = Date.now();
const oneDay = 86400000

if (!lastvisit) {
    div.textContent = "Welcome! Let us know if you have any questions";
} else if ((now - Number(lastvisit) < oneDay)) {
    div.textContent = "Back so soon! Awesome!"
} else if ((now - Number(lastvisit)) >= oneDay && (now - Number(lastvisit)) < (oneDay * 2)) {
    div.textContent = "You last visited 1 day ago."
} else if ((now - Number(lastvisit)) >= (oneDay * 2)) {
    div.textContent = `You last visited ${Math.floor((now - Number(lastvisit)) / oneDay)} days ago.`
}

localStorage.setItem("lastVisit", now);