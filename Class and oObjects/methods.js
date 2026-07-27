// 🌟 ES6 Object Methods Demonstration
// ----------------------------------

// 🧩 Method inside an object
// A method is simply a function defined inside an object.
let person = {
    name: "lalit",
    age: 22,
    address() {
        console.log("Kathmandu");
    }
};
person.address();

// 🧩 Object with method example
let employee1 = {
    name: "Lalit",
    age: 22,
    address() {
        console.log("Kochin");
    }
};
employee1.address();

// 🔑 Object.keys()
// Returns an array of property names (keys) of the object.
console.log("Printing employee1 using Object.keys():", Object.keys(employee1));
console.log("Printing person using Object.keys():", Object.keys(person));

// 🔑 Object.values()
// Returns an array of property values of the object.
console.log("Printing employee1 using Object.values():", Object.values(employee1));
console.log("Printing person using Object.values():", Object.values(person));

// 🔒 Object.seal() and Object.isSealed()
// seal() → Prevents adding/removing properties but allows modifying existing ones.
// isSealed() → Checks if the object is sealed.
let Employee3 = {
    name: "koushik",
    age: 22,
    address() {
        console.log("Hyderabad");
    }
};
console.log("Sealed Employee3 using Object.seal():", Object.seal(Employee3));
console.log("Checking if Employee3 is sealed using Object.isSealed():", Object.isSealed(Employee3));

// ❄️ Object.freeze() and Object.isFrozen()
// freeze() → Makes object completely immutable (no add/remove/change).
// isFrozen() → Checks if the object is frozen.
let Employee4 = {
    name: "koushik",
    age: 22,
    address() {
        console.log("Hyderabad");
    }
};
person.isActive = true;
person.id = 1011;
console.log("Person after adding properties:", person);
delete person.id;
console.log("Person after deleting id:", person);

console.log("Frozen Employee4 using Object.freeze():", Object.freeze(Employee4));
console.log("Checking if Employee4 is frozen using Object.isFrozen():", Object.isFrozen(Employee4));

// 🧾 Object.entries()
// Returns an array of [key, value] pairs of the object.
let Employee6 = {
    name: "koushik",
    age: 22,
    address() {
        console.log("Punjab");
    }
};
console.log("Printing Employee6 using Object.entries():", Object.entries(Employee6));

// 🔄 Object.fromEntries()
// Converts an array of [key, value] pairs into an object.
const entries = [["name", "koushik"], ["age", 22], ["address", "Punjab"]];
const obj = Object.fromEntries(entries);
console.log("Printing obj using Object.fromEntries():", obj);

// 🧬 Object.create()
// Creates a new object that inherits from another object (prototype-based inheritance).
let obj4 = { name: "Scott" };
let obj5 = Object.create(obj4);
console.log("Printing obj5.name using Object.create():", obj5.name);
obj5.age = 22;
console.log("Printing obj5.age using Object.create():", obj5.age);
console.log("Printing obj5.name again:", obj5.name);

// 🕵️ Object.hasOwn()
// Checks if an object has a specific property as its own (not inherited).
let obj6 = { name: "Scott", age: 22 };
console.log("Checking obj6 for 'name' using Object.hasOwn():", Object.hasOwn(obj6, "name"));
console.log("Checking obj6 for 'address' using Object.hasOwn():", Object.hasOwn(obj6, "address"));

// 🧠 Object.getPrototypeOf()
// Returns the prototype (parent object) of the specified object.
console.log("Prototype of obj using Object.getPrototypeOf():", Object.getPrototypeOf(obj));
console.log("Prototype of Employee6.address using Object.getPrototypeOf():", Object.getPrototypeOf(Employee6.address));
