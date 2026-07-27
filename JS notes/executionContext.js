// console.log('start');
// console.log(a,b,c); // hoisting 
// var a=10;
// let b=100
// const c=b++;
// console.log(a,b,c);
// function demo(){
    // let b=200;
    // clg(a,b,c);   // here a=10, b=200,c=101
// }
// demo();
// console.log(a,b,c);
// console.log('end');
console.log('start');
var a;
a++;
console.log(a);
function outer(){
    console.log('Outer execution');
    let b=20;
    console.log(a,b);
    return()=>{
        console.log('inner execution');
        const c=30;
        console.log(a,b,c);
    }
} let inner=outer();
inner();
console.log('end');