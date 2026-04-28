let count = 0;

let countDisplay = 
document.getElementById("count");

let increaseBtn =
document.getElementById("increaseBtn");

let resetBtn = 
document.getElementById("resetBtn");

increaseBtn.onclick = function() {
count ++;
countDisplay.innerText = count;
};

resetBtn.onclick = function(){
    count --;
    countDisplay.innerText = count;
}

