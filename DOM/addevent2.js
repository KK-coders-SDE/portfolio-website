let button1=document.querySelector('button');
button1.onclick=()=>{
    console.log('Hello');
}
let button2=document.querySelectorAll('button')[1];
button2.ondblclick=()=>{
    console.log("You have double clicked");
}