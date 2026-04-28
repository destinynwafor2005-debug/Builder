let count = 0;

let countDisplay =
document.getElementById("count");

let increaseBtn = 
document.getElementById("increaseBtn");

let decreaseBtn = 
document.getElementById("decreaseBtn");

let resetBtn = 
document.getElementById("resetBtn");

increaseBtn.onclick = function() {
    count++;
    countDisplay.innerText = count;
}

decreaseBtn.onclick = function() {
    count--;
    countDisplay.innerText = count;
}

resetBtn.onclick = function() {
    count = 0;
    countDisplay.innerText = count;
};

