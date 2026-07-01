const menuIcon = document.querySelector(".menu-icon");
const ul = document.querySelector(".ul");

menuIcon.addEventListener("click", () => {
    ul.classList.toggle("ativo");
});