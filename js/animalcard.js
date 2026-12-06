// The file path might be animal.data.something. Hmm...
// It might be better if I seperate the facts from
// the API first.

export function createCatFactCard(animal, cardHolder) {

    let cardContainer = document.createElement("div");
    let textContainer = document.createElement("div");
    let image = document.createElement("img");
    let text = document.createElement("p");
    let learnMoreButton = document.createElement("button");

    learnMoreButton.textContent = "Learn More";
    text.textContent = animal[0];
    image.setAttribute("src", animal[1]);
    image.setAttribute("alt", "placeholder");
    image.setAttribute("loading", "lazy");
    image.setAttribute("height", 200);

    cardContainer.classList.add("card");

    textContainer.appendChild(text);

    cardContainer.appendChild(image);
    cardContainer.appendChild(textContainer);
    cardContainer.appendChild(learnMoreButton);

    cardHolder.appendChild(cardContainer);

    // cardHolder.appendChild(image);
    // cardHolder.appendChild(textContainer);
    // textContainer.appendChild(text);
    // textContainer.appendChild(learnMoreButton);
}

export function animalTab() {
    
}