import { getCatData, getCatImages, GetCatFactsReady } from "./fetch.js";
import { createCatFactCard, animalTab } from "./animalcard.js";

const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const factList = document.querySelector("#fact-list");
const tabBar = document.querySelector("#tab-bar p");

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



// while (counter != 4) {
//     for (let i in catFacts) {
//         arrayNumber = i;
//         createCatFactCard(catFacts.arrayNumber, factList);
//         counter += 1;
//     }
// }
