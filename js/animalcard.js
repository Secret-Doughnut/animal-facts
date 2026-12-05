// The file path might be animal.data.something. Hmm...
// It might be better if I seperate the facts from
// the API first.

export function createAnimalFactCard(animal, cardHolder, keyword) {
        
    let textContainer = document.createElement("div");
    let image = document.createElement("img");
    let text = document.createElement("p");
    let learnMoreButton = document.createElement("button");

    learnMoreButton.textContent = "Learn More";
    text.textContent = animal;

}