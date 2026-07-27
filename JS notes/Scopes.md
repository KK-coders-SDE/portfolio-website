# Scope in JavaScript

## Definition
The place or area where a variable can be accessed is known as **scope**.

---

## Types of Scope
1. **Global Scope**
2. **Functional Scope**

---

## Global Scope
- If a variable is declared with **`var`** inside any block (except a function block), it can be accessed **outside the block**.
- Variables declared with **`let`** and **`const`** have **block/local scope**.
- If declared inside a block, they **cannot** be accessed outside that block.

### Example###
```javascript
var a = 20;
let b = 25;
const c = 45;

console.log(a, b, c); // Accessible

{
    console.log(a, b, c); // Accessible inside block
}

console.log(a, b, c); // Accessible again outside block
   

------------------------------------------------------------

example 3:
```javascript```
var a=10;
let b=20;
const c=30;
console.log(a,b,c);
{
    var a=100;
    let b=200;
    const c=300;
    console.log(a,b,c);
}
console.log(a,b,c);
------------------------------------------------------------
 ### Nested if
```javascript```
if (true){
    let a=10;
    if(true){
        console.log(a);
    }
    console.log(a);
}
console.log(a);
