let form = document.forms[0];
let inputs = document.querySelectorAll("input");
let userInput = inputs[0];
let passwordInput = inputs[1];
let submitBtn = document.querySelector("button");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload
    let username = userInput.value;
    let password = passwordInput.value;
    console.log("Username:", username);
    console.log("Password:", password);
});
