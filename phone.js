let button =
document.getElementById("changerBtn");

let colors = [" blue", "red", "gray", "purple"];

button.onclick = function() {
    let randomIndex = 
    Math.floor(Math.random * colors .length);
    document.body.style.backgroundColor =
    colors[randomIndex];
}