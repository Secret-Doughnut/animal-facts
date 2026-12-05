import { catData, catImages, GetCatFactsReady } from "./fetch.js";
import { createCatFactCard } from "./animalcard.js";

const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const factList = document.querySelector("#fact-list");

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

let counter = 0;
let arrayNumber = "Bomb";

const keys = Object.keys(catFacts);
console.log(keys);


const test = await catData();

const imageTest = await catImages();


GetCatFactsReady(test, catFacts, imageTest);


keys.forEach(fact => {
    createCatFactCard(catFacts[fact], factList)
});


// while (counter != 4) {
//     for (let i in catFacts) {
//         arrayNumber = i;
//         createCatFactCard(catFacts.arrayNumber, factList);
//         counter += 1;
//     }
// }
