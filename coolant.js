const content = document.getElementById('content');

function appendToDisplay(input){
    content.value += input
}

function clearcontent(){
    content.value = ""
}

function calculate(){
    content.value = eval(content.value);
}
    function calculate(){
       try{
          content.value = eval(content.value)
       }

       catch(error){
         content.value = "Error"
       }
    }
     