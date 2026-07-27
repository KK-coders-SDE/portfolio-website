function add(a,b){
    console.log(arguments);
    for (let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
    }
}
add(10,20,30,40,50,60,70,90);
add(10,20,30,40,50);
add(10,20,"😂😂😂😂😂😂😂😂😂😂😂😂");
add(10,20);
add();
let test=(a,...b)=>
{
    //console.log(arguments);
   console.log(a,b);
   return a+b
}
test(1,2,3,4,5)
test(1,2,3,4)
test()
test(1,2,3)

//using rest in "named functions"
let sub=function(...a){
console.log("values"+a);
}
sub(10,20);

//recursive functions
function factorial(n){
    if(n==1){
        return 1
    }else{
        return n*factorial(n-1);
    }
}
console.log("factorial of 100 is::"+factorial(100));