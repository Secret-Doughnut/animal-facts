export function wanderingDog(dogImage, main) {
    let wanderingDogCounter = Number(localStorage.getItem("counter")) || 1;

    if (localStorage.getItem("counter") === null) {
        localStorage.setItem("counter", 1);
    }
    else if (localStorage.getItem("counter")) {
        const coinFlip = Math.floor(Math.random() * 2);
        localStorage.setItem("counter", wanderingDogCounter + coinFlip);
    }

    console.log(localStorage.getItem("counter"));

    if (localStorage.getItem("counter") >= 3) {
        createWanderingDog(dogImage, main);
    }

    if (localStorage.getItem("counter") >= 7) {
        localStorage.setItem("counter", 1);
    }

}

function createWanderingDog(dogImage, main) {
    const wanderingDogCheck = document.querySelector(".wanderingdogcard");

    if (wanderingDogCheck) {
        wanderingDogCheck.remove();
    }

    let div = document.createElement("div");
    let image = document.createElement("img");
    let h2 = document.createElement("h2");
    let p = document.createElement("p");
    let a = document.createElement("a");

    image.setAttribute("src", dogImage.message);
    image.setAttribute("alt", "Wandering Dog Image");
    image.setAttribute("loading", "lazy");
    image.setAttribute("height", 175);
    image.setAttribute("width", 225);

    div.classList.add("wanderingdogcard");

    h2.textContent = "Wandering Dog";
    p.textContent = "I see that you have found me! I am a Wandering Dog. I have travelled through many different areas. I love seeing all of the different flowers! I especially like the 'purple' ones. They look blue to me, but I heard that they are actually a mystical color called 'purple'. Thank you for your time! I am off to exploring once again!";

    a.href = "https://dog.ceo/dog-api";
    a.textContent = "(Image from a Dog API)"

    div.appendChild(image);
    div.appendChild(h2);
    div.appendChild(p);
    div.appendChild(a);
    main.appendChild(div);
}