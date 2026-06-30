function inputFocus(selector){

let inputs = document.querySelectorAll(selector);

inputs.forEach((input,index)=>{

// આગળ જવા માટે
input.addEventListener("input",()=>{

if(input.value && index < inputs.length-1){

inputs[index+1].focus();

}

});


// Backspace માટે
input.addEventListener("keydown",(e)=>{

if(
e.key === "Backspace" &&
input.value === "" &&
index > 0
){

inputs[index-1].focus();

}

});

});

}


// Box page
inputFocus(".Box input");

// Email page
inputFocus(".email input");


function openPage(){
window.location.href="emailvery.html";
}
