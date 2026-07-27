//Using string literals
// let productBrands=['Apple','Samsung','Sony','LG','Nokia','MRF','Bosch','Whirlpool','Panasonic','Philips'];
// console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//using CRUDS
// let CID=["ACP-MAHARA%DUA","Abhijeet","international business","Amit","Anil","Ankit","Ashish","Atul","Avinash","Bharat","Chandan","Chirag","Deepak","Dinesh","Gaurav","Harish","Jitendra","Kamal","Karan","Kartik","Mahesh","Manoj","Nikhil"];   
// console.log(CID,CID.length,typeof CID,(typeof(typeof CID)));
// CID[2]="International Adivasi Business"; //Update
// console.log(CID[5]);//read or access
// CID.push("Rohit"); //Create
// console.log(CID);
// CID.pop(); //Delete
// console.log(CID);
// delete CID[10]; //Delete
// console.log(CID);
//using constructor
// let Ludo=new Array("Ludo King","Ludo Star","Ludo Club","Ludo Master","Ludo Party","Ludo Pro","Ludo Game","Ludo Fun","Ludo Play","Ludo World");
// console.log(Ludo,Ludo.length,typeof Ludo,(typeof(typeof Ludo)));
// let Ludo=new Array();
// Ludo[0]="Ludo King";
// Ludo[1]="Ludo Star";
// Ludo[2]="Ludo Club";
// Ludo[3]="Ludo Master";
// Ludo[4]="Ludo Party";
// Ludo[5]="Ludo Pro";
// Ludo[6]="Ludo Game";
// Ludo[7]="Ludo Fun";
// Ludo[8]="Ludo Play";
// Ludo[9]="Ludo World";
// console.log(Ludo,Ludo.length,typeof Ludo,(typeof(typeof Ludo)))

//arrays operations methods using push pop shift unshift slice splice concat join reverse sort indexOf lastIndexOf includes find findIndex filter map
//  reduce reduceRight every some fill copyWithin entries keys values
/*let productBrands=['Apple','Samsung','Sony','LG','Nokia','MRF','Bosch','Whirlpool','Panasonic','Philips'];
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//Push()
productBrands.push("Dell","HP","Lenovo");
console.log(productBrands); //pushing at last position
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//pop()
productBrands.pop(); //popping at last position
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//shift()
productBrands.shift(); //removing first element
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//unshift()
productBrands.unshift("Apple","Samsung"); //adding at first position
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//using splice() method:it can be used to add or remove elements from an array at a specific index.
//splice(startIndex, deleteCount, item1, item2, ...)
//removing elements
productBrands.splice(2, 3); //removing 3 elements starting from index 2
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//adding elements
productBrands.splice(2, 0, "Tata-Voltas", "Bluetar"); //adding 2 elements at index 2 without removing any element
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));*/

//reversing the array using ".reverse()" method, ".slice()" method, ".sort()" method , ".splice()" method
let productBrands=['Apple','Samsung','Sony','LG','Nokia','MRF','Bosch','Whirlpool','Panasonic','Philips'];
console.log(productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//reversing the array using ".reverse()" method
productBrands.reverse();
console.log("Reverse method()",productBrands,productBrands.length,typeof productBrands,(typeof(typeof productBrands)));
//reversing the array using ".slice()" method
let reversedArray=productBrands.slice(1,4).reverse();
console.log("Slice method()",reversedArray,reversedArray.length,typeof reversedArray,(typeof(typeof reversedArray)));