// Timing functions example
console.log("start");

setInterval(() => {
    console.log('hello');
}, 2000);

console.log("end");

let startBtn = document.getElementById('startBtn');
let stopBtn = document.getElementById('stopBtn'); // fixed: should use getElementById

let x;

startBtn.addEventListener("click", () => { // fixed: removed '='
    let num = 0;
    x = setInterval(() => {
        console.log(num);
        num++;
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(x);
});
