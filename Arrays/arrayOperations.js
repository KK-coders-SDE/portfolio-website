/*let EMP_Sal=[2000, 2500, 3000, 4000, 5000];
let EMP_Names=["John", "Jane", "Doe", "Smith", "Emily","scott"];
//Operations to merge salary and names into a single array of objects
// Using concat( )
mergedarray=EMP_Names.concat(EMP_Sal,EMP_Names);
console.log("emp names with salary ", mergedarray);

let empId=[101,102,103,104,105];
//using sal concat ID's with Names 
console.log(EMP_Sal.concat(EMP_Names,empId));
//joining array using ".join() methods"
let lodu=["Hello","World","How","are","you","Chalo ",'BAKCHODI KARTE HAI'];
let JoinedArray=lodu.join(" 👹");
//Op: Hello World How are you Chalo BAKCHODI KARTE HAI
console.log("Joined Array is ::", JoinedArray);
//using slice() method to get a portion of an array
//slicing method: slicing from index 1 to 4
let ludo=EMP_Names.slice(1,4);
console.log("Sliced Array is ::", ludo);
//using splice() method to add or remove elements from an array
//splice method: adding elements at index 2
let newArray=EMP_Names.splice(2,0,"Koushik","Rohit");
console.log("New Array after Splice is ::", EMP_Names);
//removing elements using splice method
let removedArray=EMP_Names.splice(3,2);
console.log("Removed Array is ::", removedArray);*/

// using map() method to create a new array by applying a function to each element of an existing array
// let cart=[2000, 2500, 3000, 4000, 5000,700,500,1000,100000];
// let res=cart.map((value)=>{
    // return value +100;
// })
// console.log("Mapped Array is ::", res);

//using filter() method to create a new array with elements that pass a test
// let filteredArray=cart.filter((value)=>{
    // return value>1000;
// })
// console.log("Filtered Array is ::", filteredArray);

//using map and filter together to create a new array with elements that pass a test and then apply a function to each element of the new array
let cart=[2000, 2500, 3000, 4000, 5000,700,500,1000];
let res=cart.filter((value)=>{
    return value>1000 && value<5000;
})
console.log("Filtered  ::", res);
let res1=res.map((value)=>{
    return value -100;
});
console.log("Mapped Array is ::", res1);
//document.write("Mapped Array is ::", res1);
//reduce() method   of array to reduce it to a single va
// value by applying a function to each element of the array
let lodu=cart.reduce((a,b)=>{
    return a+b;
})
console.log("Reduced Array using 'reduce()' is ::", lodu);
//using forEach() method to execute a function for each element of an array
cart.forEach((value)=>{
    console.log("For Each Value is ::", value);
})
//using sort () method to sort the elements of an array
let sorted=cart.sort((a,b)=>{
    return a-b;
})
console.log("Sorted Array is ::", sorted);
console.log("Descending order OF Cart is :"+cart.sort((a,b)=>{
    return b-a;
}));
//some() method to check if at least one element of an array passes a test
let some=cart.some((value)=>{
    return value>1000;
})
console.log("Some Method is ::", some);
//every() method to check if all elements of an array pass a test
let every=cart.every((value)=>{
    return value>=1000;
})
console.log("Every Method is ::", every);
//flat() method to flatten an array of arrays into a single array
let arr=[[1,2,3],[4,5,6],[7,8,9]];
let flat=arr.flat();
console.log("Flat Array is ::", flat);