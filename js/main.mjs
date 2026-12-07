import { getCatData, getCatImages, GetCatFactsReady, getBunnyData, getSnakeData } from "./fetch.js";
import { createCatFactCard } from "./animalcard.js";

const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const factList = document.querySelector("#fact-list");
const floatingBar = document.querySelector(".current-animal");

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

floatingBar.setAttribute("id", "move-up");


if (factList) {
    let counter = 0;
    const keys = Object.keys(catFacts);
    
    const catData = await getCatData();
    const catImages = await getCatImages();

    GetCatFactsReady(catData, catFacts, catImages);


    keys.forEach(fact => {
        createCatFactCard(catFacts[fact], factList)
    });
}

const placeholder = false;

if (placeholder = true) {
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
