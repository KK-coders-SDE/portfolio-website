```  Hoisting: The process of moving the declarations to the top of the scope by the interpreter during runtime 
They are of Two types 
1. Variable hoisting
2. Function hoisting

Variable Hoisting: it's the process of moving the variable declarations by the interpreter during runtime 
It allow s developer to access the variable pre declarations 
It's possible Only in var keyword
It's impossible in let and Const( we will get reference errors )
```

var a;
a=prompt("Enter the details :::");
console.log(a);
console.log(b);
var b=`lodu lalit`;
document.log("Lodu lalit")