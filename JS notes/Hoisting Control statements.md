# 📘 JavaScript Notes

---

## 🔼 Hoisting
**Definition:**  
Hoisting is the process where the JavaScript interpreter moves **declarations** (not initializations) to the top of their scope during runtime.

### Types of Hoisting
1. **Variable Hoisting**
2. **Function Hoisting**

---

### 1️⃣ Variable Hoisting
- Variables declared with `var` are hoisted.
- Variables declared with `let` and `const` are **not hoisted** (ReferenceError if accessed before declaration).
- Allows accessing variables before declaration (but value will be `undefined` until initialized).

#### Examples
```js
// Ex 1
console.log(a); // undefined
var a = 10;

// Ex 2
console.log(c); // undefined
c = prompt('enter any value');
var c;

// Ex 3
console.log(b); // undefined
var b;
b = 45;

// Ex 4
b = "lodu lalit";
console.log(b); // lodu lalit
var b;
🔄 Type Coercion (Type Casting / Conversion)
Definition:  
Converting one data type into another.

Types
Implicit Coercion → Automatic conversion by JS.

Explicit Coercion → Manual conversion using functions.

1️⃣ Implicit Type Coercion
js
console.log(10 + "2");     // "102" (Number → String)
console.log(10 + true);    // 11   (true → 1)
console.log(false + null); // 0    (false → 0, null → 0)
console.log(5 + "2");      // "52" (Number → String)

2️⃣ Explicit Type Coercion
👉 Convert to Number → Number()
js
let a = "10";
console.log(typeof a); // string

let b = Number(a);
console.log(b);        // 10
console.log(typeof b); // number

console.log(Number(true));        // 1
console.log(Number(false));       // 0
console.log(Number(null));        // 0
console.log(Number("hello"));     // NaN
console.log(Number(undefined));   // NaN
console.log(Number(""));          // 0
console.log(Number([10,20,30]));  // NaN
console.log(Number([]));          // 0
console.log(Number({}));          // NaN
console.log(Number({name:'john'})); // NaN

👉 Convert to Boolean → Boolean()
Falsy values (8 total):  
false, 0, -0, 0n, "", null, undefined, NaN

js
console.log(Boolean(1));                  // true
console.log(Boolean(0));                  // false
console.log(Boolean(null));               // false
console.log(Boolean("hello"));            // true
console.log(Boolean(undefined));          // false
console.log(Boolean(""));                 // false
console.log(Boolean([10,20,30]));         // true
console.log(Boolean([]));                 // true
console.log(Boolean({}));                 // true
console.log(Boolean({name:'john',id:101})); // true

👉 Convert to String → String()
js
console.log(String(100));                 // "100"
console.log(String(true));                // "true"
console.log(String(false));               // "false"
console.log(String("hello"));             // "hello"
console.log(String(null));                // "null"
console.log(String(""));                  // ""
console.log(String(undefined));           // "undefined"
console.log(String([10,20]));             // "10,20"
console.log(String([]));                  // ""
console.log(String({}));                  // "[object Object]"
console.log(String({name:'john',id:101}));// "[object Object]"

# ⚙️ JavaScript Operators

---

## 📌 Definition
Operators are **symbols** used to perform operations on values (operands).

---

## 🔢 Types of Operators in JavaScript

### 1️⃣ Arithmetic Operators
Used for mathematical calculations.

| Operator | Meaning        | Example   | Result |
|----------|----------------|-----------|--------|
| `+`      | Addition       | 5 + 3     | 8      |
| `-`      | Subtraction    | 5 - 3     | 2      |
| `*`      | Multiplication | 5 * 3     | 15     |
| `/`      | Division       | 10 / 2    | 5      |
| `%`      | Modulo         | 10 % 3    | 1      |
| `**`     | Exponential    | 2 ** 3    | 8      |

---

### 2️⃣ Assignment Operators
Used to assign values to variables.

| Operator | Meaning                | Example   | Result |
|----------|------------------------|-----------|--------|
| `=`      | Assign                 | x = 5     | 5      |
| `+=`     | Add & assign           | x += 3    | x = x+3 |
| `-=`     | Subtract & assign      | x -= 2    | x = x-2 |
| `*=`     | Multiply & assign      | x *= 4    | x = x*4 |
| `/=`     | Divide & assign        | x /= 2    | x = x/2 |
| `%=`     | Modulo & assign        | x %= 2    | x = x%2 |

---

### 3️⃣ Comparison Operators
Used to compare values.

| Operator | Meaning                  | Example   | Result |
|----------|--------------------------|-----------|--------|
| `==`     | Equal (value only)       | 5 == "5"  | true   |
| `===`    | Strict equal (value+type)| 5 === "5" | false  |
| `!=`     | Not equal                | 5 != "5"  | false  |
| `!==`    | Strict not equal         | 5 !== "5" | true   |
| `>`      | Greater than             | 10 > 5    | true   |
| `<`      | Less than                | 3 < 5     | true   |
| `>=`     | Greater or equal         | 5 >= 5    | true   |
| `<=`     | Less or equal            | 4 <= 5    | true   |

---

### 4️⃣ Logical Operators
Used for logical operations.

| Operator | Meaning      | Example        | Result |
|----------|--------------|----------------|--------|
| `&&`     | AND          | true && false  | false  |
| `||`     | OR           | true || false  | true   |
| `!`      | NOT          | !true          | false  |

---

### 5️⃣ Bitwise Operators
Work on binary representations.

| Operator | Meaning        | Example   | Result |
|----------|----------------|-----------|--------|
| `&`      | AND            | 5 & 1     | 1      |
| `|`      | OR             | 5 | 1     | 5      |
| `^`      | XOR            | 5 ^ 1     | 4      |
| `~`      | NOT            | ~5        | -6     |
| `<<`     | Left shift     | 5 << 1    | 10     |
| `>>`     | Right shift    | 5 >> 1    | 2      |

---

### 6️⃣ Ternary Operator
Conditional operator (short form of `if-else`).

```js
let age = 18;
let result = (age >= 18) ? "Adult" : "Minor";
console.log(result); // "Adult"

## ❌ NaN (Not a Number)
- **NaN** is a special value in JavaScript.  
- It represents an invalid or unrepresentable numeric result.  
- Even though it means "Not a Number", its **data type is `Number`**.

```js
console.log(typeof NaN); 
// Output: "number"

eg: console.log(100-'hello');
console.log(10+undefined);
NaN is not equal to itself```

eg:
console.log(NaN==NaN)
Op: false

`==` Equality Operators: It will check wheather data is equal or not 
It 'll check the datatype and allows Type coercion


## 1️⃣ Arithmetic Operators
**Def:** Used for mathematical calculations.  
**Syntax Rule:** `operand operator operand`  
**Example:**
```js
let a = 10, b = 3;
console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33
console.log(a % b); // 1
console.log(a ** b); // 1000
2️⃣ Assignment Operators
Def: Used to assign values to variables.
Syntax Rule: variable operator value  
Example:

js
let x = 5;
x += 3; // 8
x -= 2; // 6
x *= 2; // 12
x /= 3; // 4
x %= 3; // 1
3️⃣ Comparison Operators
Def: Used to compare two values.
Syntax Rule: operand operator operand → boolean  
Example:

js
console.log(5 == "5");   // true
console.log(5 === "5");  // false
console.log(10 != 5);    // true
console.log(10 !== "10");// true
console.log(7 > 3);      // true
console.log(7 < 3);      // false
console.log(5 >= 5);     // true
console.log(4 <= 5);     // true
4️⃣ Logical Operators
Def: Used for logical (boolean) operations.
Syntax Rule: operand operator operand  
Example:

js
console.log(true && false); // false
console.log(true || false); // true
console.log(!true);         // false
5️⃣ Bitwise Operators
Def: Work on binary representations of numbers.
Syntax Rule: Operates at bit level.
Example:

js
console.log(5 & 1);  // 1   (AND)
console.log(5 | 1);  // 5   (OR)
console.log(5 ^ 1);  // 4   (XOR)
console.log(~5);     // -6  (NOT)
console.log(5 << 1); // 10  (Left shift)
console.log(5 >> 1); // 2   (Right shift)
6️⃣ Ternary Operator
Def: Conditional operator (short form of if-else).
Syntax Rule: condition ? expr1 : expr2  
Example:

js
let age = 18;
let result = (age >= 18) ? "Adult" : "Minor";
console.log(result); // "Adult"
7️⃣ Type Operators
Def: Used to check or identify types.
Syntax Rule: typeof operand, object instanceof Constructor  
Example:

js
console.log(typeof "hello"); // string
console.log(typeof 123);     // number
let arr = [];
console.log(arr instanceof Array); // true
❌ NaN (Not a Number)
Def: Special value representing invalid numeric results.
Syntax Rule: Returned when numeric conversion fails.
Example:

js
console.log(typeof NaN); // "number"
console.log(0 / 0);      // NaN
console.log(Number("abc")); // NaN
console.log(Math.sqrt(-1)); // NaN
📝 Quick Recap
Arithmetic → Math operations.

Assignment → Assign/update values.

Comparison → Compare values.

Logical → Boolean logic.

Bitwise → Binary operations.

Ternary → Conditional shorthand.

Type → Check/convert types.

NaN → Special invalid numeric value.

