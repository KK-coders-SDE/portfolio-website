import { username as loginUserId, password as loginPassword } from './cart1.js';
import LoginDemo from './cart1.js';

let username = "Koushik";
let Password = "456";

console.log(username);       // Local variable: Koushik
console.log(Password);       // Local variable: 456
console.log(loginUserId);    // Imported from cart1.js: JohnDoe
console.log(loginPassword);  // Imported from cart1.js: password123

LoginDemo();                 // Calls the default export function
