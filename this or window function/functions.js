//This keywords
//Point towards Objects 
// method overloading
console.log(this);
//method overload
function lodu(a,b){
    console.log('add1 is executed');
    return a+b;
}
function lodu(a,b,c){
    console.log('add2 is executed');
    return a+b+c;

}
function lodu(a,b,c,d){
    console.log('add3 is executed');
    return a+b+c+d;
    
}
lodu(10,20)

//executinf using Method Overloading with Arrow function
let x= (a,b)=>{
    console.log('Sum1 executed');
    clg(a+b)
}
 x= (a,b,c,d)=>{
    console.log('Sum1 executed');
    clg(a+b+c+d+e);
}
console.log(x(10,20,30,40));