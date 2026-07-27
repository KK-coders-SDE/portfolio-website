// Data  types it tells which data type is stored in a variable 
/* PRIMITIVE DATA TYPES                 ??  non Primitive data types
//Number                                    array
string                                      functions
Boolean                                     Objects
null
bigint
symbol */
// Numbers : all have decimals, integers, string values,short byte all are  Numbers 
// strings : It can store alphanumeric characters enclosed within ("",'',``)
let a = prompt('Enter the Data_types');
console.log("Value of " + a + " " + typeof a);

let b;
console.log(b + " " + typeof b);

// null
b = null;
console.log(b + " " + typeof b);

let c = 123n;
console.log(c + " " + typeof c);

let d = Symbol(123n);
console.log(d.toString() + " " + typeof d);

e=null
console.log(e+typeof e);
console.log(typeof(typeof(e)));