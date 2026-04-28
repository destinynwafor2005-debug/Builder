let input =
document.getElementById("taskInput");

let addBtn =
document.getElementById("addBtn");

let taskList =
document.getElementById("taskList");

addBtn.onclick = function(){
    let task = input.value;

    if (task == "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

    let deleteBtn = 
    document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

li.appendChild(deleteBtn);
taskList.appendChild(li);

input.value = "";

};

