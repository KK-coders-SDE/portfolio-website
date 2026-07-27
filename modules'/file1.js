import a from './file2.js';              // default export
import { b, c, add, diff } from './file2.js'; // named exports

console.log(a);            // 20
console.log(b);            // 20
console.log(c);            // 30
console.log(add(5, 10));   // 15
console.log(diff(12, 12)); // 0
