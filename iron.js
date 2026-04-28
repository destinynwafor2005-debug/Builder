let button =
document.getElementById("rareBtn");

let colors = ["blue","Royal blue", "crimson", "Emerald Green", 
    "golden yellow", "Midnight Black", "Pure White", "Lavender Purple", "Turquoise", "Burnt Orange", "Charcoal Gray"
];

button.onclick  = function(){
    let randomIndex = 
    Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor =
    colors[randomIndex];
};