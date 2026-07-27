let bingo = document.querySelector("button");
let input = document.querySelector("input");
let list = document.querySelector("ul"); // assuming you want to append <li> to a <ul>

bingo.addEventListener("click", () => {
    let inputs = input.value; 
    list.innerHTML += `<li>${inputs}</li>`; 
    input.value = ""; 
});
