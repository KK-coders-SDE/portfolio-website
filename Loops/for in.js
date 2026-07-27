// Array example
let names = ['john', 'smith', 'miller'];

// Using for...in → gives indexes
for (let i in names) {
    console.log(i);          // prints 0,1,2 (indexes)
    console.log(names[i]);   // prints john, smith, miller (values)
}

// Better: Using for...of → gives values directly
for (let name of names) {
    console.log(name);       // prints john, smith, miller
}

// Object example
let person = { name: 'John', id: "1ABD101", sal: 80000 };

// for...in → iterates over property names
for (let key in person) {
    console.log(key);        // prints name, id, sal
    console.log(person[key]); // prints John, 1ABD101, 80000
}
