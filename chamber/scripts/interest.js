import { interests } from "../data/interest.mjs";

const cards = document.querySelector("#cards");

function displayCards(o) {
    cards.innerHTML = "";
    o.forEach((interest) => {
        const card = document.createElement("div");
        const title = document.createElement("h2");
        const img = document.createElement("figure");
        const address = document.createElement("address");
        const description = document.createElement("p");
        const learnMore = document.createElement("button");

        title.textContent = interest.name;
        img.innerHTML = `<img src="${interest.img}" alt="Image representing the place" loading="lazy" width=400 height=300>`;
        address.textContent = interest.address;
        description.textContent = interest.description;
        learnMore.textContent = "Learn More";

        card.appendChild(title);
        card.appendChild(img);
        card.appendChild(address);
        card.appendChild(description);
        card.appendChild(learnMore);

        cards.appendChild(card);
    })
}

displayCards(interests);