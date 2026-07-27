// let add=(a,b)=>a+b;
// let diff=(a,b)=>a-b;
// let mul=(a,b)=>a*b;
// let div=(a,b)=>a/b;
// function calculate(num1,num2,callback){
    // console.log(callback(num1,num2));
// }
    // calculate(10,20,add);
    // calculate(10,20,diff);
    // calculate(10,20,mul);
    // calculate(10,20,div);

// function divisibility factors 
let Div2 = (a) => {
  if (a % 2 == 0) {
    return "Divisible by 2";
  } else {
    return "Not divisible by 2";
  }
};

let Div5 = (a) => {
  if (a % 5 == 0) {
    return "Divisible by 5";
  } else {
    return "Not divisible by 5";
  }
};

let Div7 = (a) => {
  if (a % 7 == 0) {
    return "Eligible by 7";
  } else {
    return "Not eligible by 7";
  }
};

let X = function(num1, callback) {
  console.log(callback(num1));
};

// ✅ Proper callback calls
X(10, Div2);
X(10, Div5);
X(10, Div7);
