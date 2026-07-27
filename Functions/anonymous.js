// ✅ Functions with parameters and return statement
let x = function(a, b) {
    console.log(a++ + --b); // prints sum after increment/decrement
    return a++ * b++;       // returns product after post-increment
};
console.log(typeof x); // function
console.log(x(5, 3));  // call with arguments

// ✅ Functions without parameters but with return statement
let CID = function() {
    let age = prompt("Enter the age:");
    let sal = prompt("Enter the salary:");
    if ((age > 18 || age > 21) && (sal > 100000)) {
        return "Magar laale meoww Ghapa gap";
    } else {
        return "Chahe kuch bhi karle Adivasi international ke saath vyavahaar karna padega 😂😂😂😂😂😂";
    }
};
console.log(CID()); // call the function to execute

// ✅ Functions without parameters and without return statement
let ACP = function() {
    let n = prompt("Enter a number:");
    for (let i = 1; i <= 10; i++) { // fixed loop range
        let result = n * i;
        console.log(`${n} X ${i} = ${result}`);
    }
};
ACP(); // call to print multiplication table
