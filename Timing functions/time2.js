let btn = document.querySelector('button'); // selects the button
let h1 = document.querySelector('h1');      // selects the h1

btn.addEventListener("click", () => {
    let num = 100;
    let x = setInterval(() => {
        if (num >= 0) {
            h1.innerText = num;
            num--;
        } else {
            clearInterval(x);
            h1.innerText = 'Time Up Lodu';
        }
    }, 1000); // better to use 1000ms for exact 1 second
});
