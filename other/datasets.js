const list = document.querySelectorAll("li");
const div = document.createElement("div");
document.body.appendChild(div);

list.forEach(element => {
    element.addEventListener('click', () => {
        div.innerHTML = `
        <h2>Item Details</h2>
        <p>Name: ${element.dataset.name}</p>
        <p>Category: ${element.dataset.category}</p>
        <p>Color: ${element.dataset.color}</p>
        `;
    });
});

function createAdder(x) {
    return function (y) {
        return x + y;
    };
}

const addFive = createAdder(5);
const addTen = createAdder(10);

console.log(addTen(3));