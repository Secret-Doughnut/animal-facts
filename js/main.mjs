import { getCatData, getCatImages, GetCatFactsReady, getBunnyData, getSnakeData, getCorrectAnswersData, getWrongAnswersData } from "./fetch.js";
import { createAnimalFactCard, createCatFactCard } from "./animalcard.js";
import { checkAnswer, generateQuestion } from "./quiz.js";
import { createAnimalCreditCard, createCatCreditCard } from "./credits.js";

const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const factList = document.querySelector("#fact-list");
const floatingBar = document.querySelector(".current-animal");
const barName = document.querySelector(".current-animal p");
const animalButton = document.querySelectorAll(".current-animal button");
const answerBox = document.querySelector("#quiz");
const questionBox = document.querySelector("#quiz p");
const answerButtons = document.querySelectorAll("#true-or-false p");
const messageThing = document.querySelector(".message");
const credit = document.querySelector("#credit");
const visit = document.querySelector("#visit");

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
        createCards();
    })
});

// floatingBar.setAttribute("id", "move-up");

// floatingBar.removeAttribute("id");


async function createCards() {
    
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



// while (counter != 4) {
//     for (let i in catFacts) {
//         arrayNumber = i;
//         createCatFactCard(catFacts.arrayNumber, factList);
//         counter += 1;
//     }
// }

if (answerBox) {
    const correctAnswers = await getCorrectAnswersData();
    const wrongAnswers = await getWrongAnswersData();

    const answer = generateQuestion(correctAnswers, wrongAnswers, questionBox);

    let usersAnswer = "Waiting for input";
    
    answerButtons.forEach(button => {
        button.addEventListener("click", () => {
            usersAnswer = button.textContent;

            // Function to check the answer here:
            checkAnswer(usersAnswer, answer, messageThing);
        })
    })
}

if (credit) {
    const catImages = await getCatImages();
    const bunnyData = await getBunnyData();
    const snakeData = await getSnakeData();

    createCatCreditCard(catImages, credit);
    createAnimalCreditCard(bunnyData, credit);
    createAnimalCreditCard(snakeData, credit);
}

if (visit) {
    let counter = Number(localStorage.getItem("time-visited")) || 1;

    if (localStorage.getItem("time-visited") === null) {
        localStorage.setItem("time-visited", 1);
    }
    else if (localStorage.getItem("time-visited")) {
        localStorage.setItem("time-visited", counter + 1);
        visit.textContent = `Nice to see you again! You have been here ${localStorage.getItem("time-visited")} times!`
    }
}
