let form = document.forms[0];
let userInput = document.getElementById("UsernameInput");
let passwordInput = document.getElementById("PasswordInput"); 
let passwordErr = document.getElementById("Passworderror");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let username = userInput.value.trim();
  let password = passwordInput.value.trim();

  // Reset styles
  userInput.style.border = "";
  passwordInput.style.border = "";
  passwordErr.style.display = "none";
  passwordErr.textContent = "";

  if (username === "") {
    userInput.style.border = "2px solid red";
  }

  if (password === "") {
    passwordErr.style.display = "block";
    passwordErr.textContent = "Password is required!";
    passwordInput.style.border = "2px solid red";
  }

  if (username !== "" && password !== "") {
    console.log(username, password);
    userInput.value = "";
    passwordInput.value = "";
    alert("Form submitted successfully!");
  }
});

// Password strength check on keyup
passwordInput.addEventListener("keyup", () => {
  let password = passwordInput.value;

  let lower = /[a-z]/;
  let upper = /[A-Z]/;
  let special = /[#@$.!^&*]/;

  if (!lower.test(password)) {
    passwordErr.textContent = "It must contain lowercase";
    passwordErr.style.display = "block";
  } else if (!upper.test(password)) {
    passwordErr.textContent = "It must contain uppercase";
    passwordErr.style.display = "block";
  } else if (!special.test(password)) {
    passwordErr.textContent = "It must contain special characters";
    passwordErr.style.display = "block";
  } else if (password.length < 8) {
    passwordErr.textContent = "It must contain at least 8 characters";
    passwordErr.style.display = "block";
  } else {
    passwordErr.textContent = "";
    passwordErr.style.display = "none";
  }
});
