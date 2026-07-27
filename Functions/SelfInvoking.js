// Function 1 - IIFE
(function fun1(){
    console.log('Function 1 executed');
})();

// Function 2 - IIFE with return
let fun2 = (function(){
    console.log("Function 2 executed");
    return "Function 2 return value";
})();
console.log(fun2);

// Function 3 - Arrow IIFE
let fun3 = (() => {
    console.log('Function 3 executed');
    return "Function 3 return value";
})();
console.log(fun3);

// Nested layers with triple ()
// Nested layers with triple () calls
let x = (() => {
    console.log('Layer 1 executed');
    return (() => {
        console.log('Inner layer 2 executed');
        return (() => {
            console.log('Inner layer 3 executed');
            return () => {
                console.log('Final layer executed');
                return "Final value";
            };
        })();
    })();
})()()();

console.log(x);



