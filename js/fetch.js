export async function getCatData() {
    try {
        const response = await fetch("https://catfact.ninja/facts?max_length=999&limit=333&page=1");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getCatImages() {
    try {
        const response = await fetch("./json/catfacts.json");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getBunnyData() {
        try {
        const response = await fetch("./json/bunnyfacts.json");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getSnakeData() {
        try {
        const response = await fetch("./json/snakefacts.json");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getCorrectAnswersData() {
        try {
        const response = await fetch("./json/correctanswers.json");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getWrongAnswersData() {
        try {
        const response = await fetch("./json/falseanswers.json");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}

export async function getRandomDogImage() {
        try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        if (response.ok) {
            const data = await response.json();
            return await data;
        }
        else {
            throw Error(await response.text());
        }
    }
    catch (error) {
        console.log(error);
    }
}


// The following function is to select the facts 
// I would like to display on the site itself.

export function GetCatFactsReady(data, dictionary, imageData) {

    dictionary.fact1[0] = data.data[331].fact;
    dictionary.fact2[0] = data.data[3].fact;
    dictionary.fact3[0] = data.data[309].fact;
    dictionary.fact4[0] = data.data[173].fact;

    dictionary.fact1[1] = imageData.credits[0].picture;
    dictionary.fact2[1] = imageData.credits[1].picture;
    dictionary.fact3[1] = imageData.credits[2].picture;
    dictionary.fact4[1] = imageData.credits[3].picture;
}