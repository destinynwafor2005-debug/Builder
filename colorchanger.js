let button = 
document.getElementById("colorBtn");

let colors = ["red", "blue", "green", "tomato", "gray",
    "yellow", "purple", "whitesmoke"
];

button.onclick = function(){
    let randomIndex = 
    Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor =
    colors[randomIndex];
};


