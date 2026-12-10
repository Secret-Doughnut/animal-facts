export function createCatCreditCard(creditData, ul) {

    creditData.credits.forEach(data => {
        // console.log(data);
        const section = document.createElement("section");
        const author = document.createElement("a");
        const factAuthor = document.createElement("a");
        const image = document.createElement("img");
        const title = document.createElement("h2");

        image.setAttribute("src", data.picture);
        image.setAttribute("alt", data.alt);
        image.setAttribute("loading", "lazy");
        image.setAttribute("height", 150);
        image.setAttribute("width", 200);

        title.textContent = "Credits"
        author.textContent = data.author;
        author.href = data.credit;
        factAuthor.textContent = data.factauthor;
        factAuthor.href = data.factcredit;

        section.appendChild(image);
        section.appendChild(title);
        section.appendChild(author);
        section.appendChild(factAuthor);
        ul.appendChild(section);
    });
}

export function createAnimalCreditCard(creditData, ul) {

    creditData.facts.forEach(data => {
        // console.log(data);
        const section = document.createElement("section");
        const author = document.createElement("a");
        const factAuthor = document.createElement("a");
        const image = document.createElement("img");
        const title = document.createElement("h2");

        image.setAttribute("src", data.image);
        image.setAttribute("alt", data.alt);
        image.setAttribute("loading", "lazy");
        image.setAttribute("height", 150);
        image.setAttribute("width", 200);

        title.textContent = "Credits"
        author.textContent = data.author;
        author.href = data.imageCredit;
        factAuthor.textContent = data.nameOfSource;
        factAuthor.href = data.source;

        section.appendChild(image);
        section.appendChild(title);
        section.appendChild(author);
        section.appendChild(factAuthor);
        ul.appendChild(section);
    })
}