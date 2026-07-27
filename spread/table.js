let form = document.getElementById("form");

let username = document.getElementById("username");
let password = document.getElementById("password");
let email = document.getElementById("email");

let table = document.getElementById("dataTable");

form.addEventListener("submit", function(event){

    event.preventDefault();

    if(username.value == ""){
        alert("Enter Username");
        return;
    }

    if(password.value == ""){
        alert("Enter Password");
        return;
    }

    if(email.value == ""){
        alert("Enter Email");
        return;
    }

    if(!email.value.includes("@") || !email.value.includes(".com")){
        alert("Enter Valid Email");
        return;
    }

    let tr = document.createElement("tr");

    let td1 = document.createElement("td");
    td1.textContent = username.value;

    let td2 = document.createElement("td");
    td2.textContent = password.value;

    let td3 = document.createElement("td");
    td3.textContent = email.value;

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);

    table.appendChild(tr);

    form.reset();

});