 


console.log("Script chargé");

const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");

console.log(body);
console.log(bouton);

function basculer() {
    body.classList.toggle("sombre");

    if (body.classList.contains("sombre")) {
        bouton.textContent = "Mode clair";

    } else {
        bouton.textContent = "Mode méchant  ";
    }
}

bouton.addEventListener("click", basculer);





 