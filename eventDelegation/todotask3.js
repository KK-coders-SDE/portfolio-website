// let input = document.querySelector('input');
// let btn = document.querySelector('button');
// let ul = document.querySelector('ul');
// 
// btn.addEventListener("click", (e) => {
    // e.preventDefault();
// 
    // let text = input.value.trim();
    // if (text === "") return; // avoid empty items
// 
   // create li
    // let li = document.createElement("li");
// 
  //  span for text
    // let span = document.createElement("span");
    // span.textContent = text;
// 
  //  edit button
    // let editBtn = document.createElement("button");
    // editBtn.textContent = "Edit";
    // editBtn.addEventListener("click", () => {
        // let newText = prompt("Edit item:", span.textContent);
        // if (newText !== null && newText.trim() !== "") {
            // span.textContent = newText.trim();
        // }
    // });
// 
  //  delete button
    // let deleteBtn = document.createElement("button");
    // deleteBtn.textContent = "Delete";
    // deleteBtn.addEventListener("click", () => {
        // ul.removeChild(li);
    // });
// 
   // append everything
    // li.appendChild(span);
    // li.appendChild(editBtn);
    // li.appendChild(deleteBtn);
    // ul.appendChild(li);
// 
   // clear input
    // input.value = "";
// });
// 

let forms=document.forms[0];
let UserInput=document.querySelector('input')[0];
let PasswordInput=document.querySelector('input')[1];
forms.addEventListener("click",(e)=>{
    e.preventDefault();
    let username=UserInput.value;
    let Password=PasswordInput.value;
    if(username===""||password===""){
        console.log(alert("Invalid Credentials"));
    }else{
        console.log(username,password);
    }
})