let nameInput = 
document.getElementById("nameInput");

let service = 
document.getElementById(`service`);

let result = 
document.getElementById("result");

document.getElementById("bookBtn").onclick 
= function() {
    let name = nameInput.value;
    let selectedService = service.value;

    if (name === "") {
        alert("please enter your name");
        return;
    }

    result.innerText = " Booking Confirmed for "
     + name + " ( " + selectedService + 
     " ) ";
      
};