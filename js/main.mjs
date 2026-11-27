const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("#navigation");
const visit = document.querySelector("#visit");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("show");
    navigation.classList.toggle("show");
})