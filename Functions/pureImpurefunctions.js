function sum(a,b){
    return a+b;
}
sum(10,30); // Pure function

let count=0;
function impure(){
    count++;
    console.log(count);
}
impure(); // Impure function
