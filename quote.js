let quotes = [

    "Believe in yourself.",
    "Never give up.",
    "Dream big.",
    "Stay positive.",
    "Success needs hard work.",
    "Learn from mistakes.",
    "Be kind to everyone.",
    "Practice makes perfect.",
    "Time is precious.",
    "Keep moving forward.",
    //"Abey Lodu lo mera bhadwe"

];

let quote = document.getElementById("quote");
let btn = document.getElementById("btn");

btn.addEventListener("click", function(){

    let random = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[random];

});