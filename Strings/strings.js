/*// 🌟 String Operations in JavaScript (ES6)
// ----------------------------------------

// Prompt user for input string
let str = prompt("Enter the string:");

// 🔠 toUpperCase()
// Converts the string to uppercase.
console.log("Using toUpperCase():", str.toUpperCase());

// 🔡 toLowerCase()
// Converts the string to lowercase.
console.log("Using toLowerCase():", str.toLowerCase());

// ✅ toWellFormed()
// Returns a well-formed string (fixes invalid surrogate pairs).
console.log("Using toWellFormed():", str.toWellFormed());

// ✂️ trim()
// Removes whitespace from both ends of the string.
console.log("Using trim():", str.trim());

// 🔄 replaceAll()
// Replaces all occurrences of a substring with another.
console.log("Using replaceAll():", str.replaceAll("a", "@"));

// 🔄 replace()
// Replaces first occurrence of substring with another.
console.log("Using replace():", str.replace("H", "#"));

// 🔢 charAt()
// Returns character at given index.
console.log("Using charAt(2):", str.charAt(2));

// 🔢 charCodeAt()
// Returns Unicode value of character at given index.
console.log("Using charCodeAt(2):", str.charCodeAt(2));

// 🔎 startsWith()
// Checks if string starts with given substring.
console.log("Using startsWith('U'):", str.startsWith("U"));

// 🔎 endsWith()
// Checks if string ends with given substring.
console.log("Using endsWith('d'):", str.endsWith("d"));

// 🔪 split()
// Splits string into array based on delimiter.
console.log("Using split(' '):", str.split(" "));

// 🔍 indexOf()
// Returns index of first occurrence of substring.
console.log("Using indexOf('a'):", str.indexOf("a"));

// 🔍 lastIndexOf()
// Returns index of last occurrence of substring.
console.log("Using lastIndexOf('a'):", str.lastIndexOf("a"));

// ✂️ slice()
// Extracts part of string (start, end).
console.log("Using slice(1, 4):", str.slice(1, 4));

// ✂️ substring()
// Extracts part of string (start, end).
console.log("Using substring(1, 4):", str.substring(1, 4));
let uu="acp_mahapradyuman ";
console.log(u.slice('a','2'));*/

//program to reverse a string
//palindrome
//largest element in an array
//count words
let str=prompt("Enter the string to check wheather it's a pallindrome or not , reverse a string ")
reversedstr=str.split("").reverse().join("");
console.log('reversed strings:',reversedstr);
if(str==reversedstr){
    console.log('palindrome');
}else{
    console.log('not a pallindrome');
}
//largest element in an array
// largest element in an array
function findLargest(arr) {
    if (arr.length === 0) return null; // handle empty array
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
// example usage:
// console.log(x([3, 7, 2, 9, 4])); // 9