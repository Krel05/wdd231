const hamButton = document.querySelector("#nav-button");
const nav = document.querySelector("nav");

hamButton.addEventListener("click", () => {
    const isOpen = hamButton.classList.toggle("show");
    //Attribute for accesibility
    hamButton.setAttribute("aria-expanded", isOpen);
    nav.classList.toggle("show");
})