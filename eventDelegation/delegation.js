/*let li1 = document.querySelectorAll("li")[0];
li1.addEventListener("click", () => {
    li1.style.backgroundColor = "red";
});

let li2 = document.querySelectorAll("li")[1];
li2.addEventListener("click", () => {
    li2.style.backgroundColor = "green";
});

let li3 = document.querySelectorAll("li")[2];
li3.addEventListener("click", () => {
    li3.style.backgroundColor = "blue";  // ✅ fixed
});

let li4 = document.querySelectorAll("li")[3];
li4.addEventListener("click", () => {
    li4.style.backgroundColor = "yellow";
});

let li5 = document.querySelectorAll("li")[4];
li5.addEventListener("click", () => {
    li5.style.backgroundColor = "orange";
});

let li6 = document.querySelectorAll("li")[5];
li6.addEventListener("click", () => {
    li6.style.backgroundColor = "violet";  // ✅ corrected to match HTML
});

let li7 = document.querySelectorAll("li")[6];
li7.addEventListener("click", () => {
    li7.style.backgroundColor = "red";
});

let li8 = document.querySelectorAll("li")[7];
li8.addEventListener("click", () => {
    li8.style.backgroundColor = "yellowgreen";  // ✅ Rivergreen → green
});*/
// let lis=document.querySelectorAll("li");
// for ( i=0;i<i<lis.length;i++){
    // lis[i].addEventListener("click",()=>{
        // lis[i].style.backgroundColor=lis[i].innerText;
    // })
// }
// 
let ul = document.querySelector("ul");

ul.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        let color = event.target.innerText.trim().toLowerCase();
        event.target.style.backgroundColor = color;
    }
});
