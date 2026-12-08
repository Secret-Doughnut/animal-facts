import { getCatData, getCatImages, GetCatFactsReady, getBunnyData, getSnakeData, getCorrectAnswersData, getGetWrongAnswersData } from "./fetch.js";
import { createAnimalFactCard, createCatFactCard } from "./animalcard.js";

const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const factList = document.querySelector("#fact-list");
const floatingBar = document.querySelector(".current-animal");
const barName = document.querySelector(".current-animal p");
const animalButton = document.querySelectorAll(".current-animal button");
const answerBox = document.querySelector("#quiz");

let currentAnimal = "Cats";

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("show");
    navigation.classList.toggle("show");
})

const catFacts = {
    "fact1": ["fact", "image"],
    "fact2": ["fact", "image"],
    "fact3": ["fact", "image"],
    "fact4": ["fact", "image"],
};

if (floatingBar) {
    floatingBar.addEventListener("click", () => {

    if (!floatingBar.hasAttribute("id")) {
        floatingBar.setAttribute("id", "move-up");
    }
    else if (floatingBar.hasAttribute("id")) {
        floatingBar.removeAttribute("id");
    }
})
}


animalButton.forEach(button => {
    button.addEventListener("click", () => {
        barName.textContent = button.textContent;
        currentAnimal = button.textContent;
        console.log(currentAnimal);
        createCards();
    })
});

// floatingBar.setAttribute("id", "move-up");

// floatingBar.removeAttribute("id");


async function createCards() {
    console.log(currentAnimal);
    
    if (factList) {
        if (currentAnimal == "Cats") {
        const keys = Object.keys(catFacts);
    
        const catData = await getCatData();
        const catImages = await getCatImages();

        GetCatFactsReady(catData, catFacts, catImages);

        factList.innerHTML = "";

        keys.forEach(fact => {
            createCatFactCard(catFacts[fact], factList)
        });
    }
    else if (currentAnimal == "Bunnies") {
        factList.innerHTML = "";
        console.log("I am now a bunny!");
        const bunnyData = await getBunnyData();
        createAnimalFactCard(bunnyData, factList);
    }
    else if (currentAnimal == "Snakes") {
        factList.innerHTML = "";
        console.log("I am now a snake!");
        const snakeData = await getSnakeData();
        console.log(snakeData);
        createAnimalFactCard(snakeData, factList);
    }
    }
}

createCards();

// if (factList) {
//     let counter = 0;
    
//     if (currentAnimal = "Cats") {
//         const keys = Object.keys(catFacts);
    
//         const catData = await getCatData();
//         const catImages = await getCatImages();

//         GetCatFactsReady(catData, catFacts, catImages);


//         keys.forEach(fact => {
//             createCatFactCard(catFacts[fact], factList)
//         });
//     }
//     else if (currentAnimal = "Bunnies") {
//         console.log("I am now a bunny!");
//     }
// }

const placeholder = false;

if (placeholder == true) {
    const bunnyData = await getBunnyData();
    const snakeData = await getSnakeData();
}



// while (counter != 4) {
//     for (let i in catFacts) {
//         arrayNumber = i;
//         createCatFactCard(catFacts.arrayNumber, factList);
//         counter += 1;
//     }
// }

if (answerBox) {

}
