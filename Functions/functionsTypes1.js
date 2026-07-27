// Function Expression: A function assigned to a variable.
// Hoisting is impossible for function expressions.

let x1 = () => {
    console.log('Function is executed');
};
console.log(x1); // prints the function definition, not execution

let y = function() {
    console.log("lodu executed");
};
console.log(y); // prints the function definition

/* 
First-Class Functions:
JavaScript treats functions as first-class citizens.
That means functions are treated like normal values (Number, String, Object).
Because of this, we can:
- Store them in variables
- Pass them as arguments
- Return them from other functions
*/

let x = () => {
    // We can pass functions as arguments or store them in arrays
    let arr1 = [10, 20, 30, 40];
    let arr2 = [() => console.log("Func1"), () => console.log("Func2"), () => console.log("Func3")];

    // Instead of adding arrays (which concatenates as strings), use spread or concat
    let arr3 = [...arr1, ...arr2];

    console.log("Result of both arrays:");
    console.log(arr3); // shows numbers + function references
};
x(); // executes the function
