// Math examples
console.log(Math.min(2, 382, 19, 28));
console.log(Math.max(2, 3, 4, 6, 1, 44));
console.log(Math.pow(2, 10));
console.log(Math.round(1.23));   // round ignores second argument
console.log(Math.round(9.10));
console.log(Math.ceil(8.4));
console.log(Math.ceil(2.5));
console.log(Math.ceil(8.9));
console.log(Math.floor(1.23));
console.log(Math.floor(8.94));
console.log(Math.floor(8.99));
console.log(Math.trunc(8.45));
console.log(Math.trunc(9.999));
console.log(Math.trunc(18.99));
console.log(Math.random());

// ✅ OTP generator
function generateOTP() {
  // generate 4-digit OTP
  let otp = Math.floor(Math.random() * 10000);

  // ensure it's exactly 4 digits (1000–9999)
  if (otp >= 1000 && otp <= 9999) {
    console.log("Your OTP:", otp);
    alert("Your OTP is: " + otp);
  } else {
    generateOTP(); // retry if not 4 digits
  }
}

// ✅ Button click handler
let b = document.getElementById("b");
b.addEventListener("click", generateOTP);
