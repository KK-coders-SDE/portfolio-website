let inputs = document.querySelectorAll('input'); // get all inputs
let btn = document.querySelector("button");
let tbody = document.querySelector("tbody");

btn.addEventListener("click", (e) => {
    e.preventDefault();
    let name = inputs[0].value;
    let designation = inputs[1].value;
    let email = inputs[2].value;

    tbody.innerHTML += `
    <tr>
        <td>${name}</td>
        <td>${designation}</td>
        <td>${email}</td>
    </tr>`;
});
