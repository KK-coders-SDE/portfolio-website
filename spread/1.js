// spread operator(...)-copy elements / or object properties 
//and paste it in new arrayor new object 
//es6 version 
let arr1=[1,2,3];
let arr2=[4,5,6,7];
let arr3=[...arr1,...arr2];
console.log(arr3);
console.log(Math.max(...arr2));
let address={
    area:'Hyderabad',
    name:'lalit kumar',
    designation: 'SDE-T',
    pincode:500029
}
let person={
    name:"Munna Tripathi",
    id:"A102B-12",
...address
}
console.log(person);
//shaloow copy
let orginal=[[1,2,3,4],4,6,7,8,9];
let duplicate=[...orginal];
console.log(orginal[0][0]);
console.log(duplicate[0][0]);
let orginalObj={
    name:"MS-D",
    address:{
        area:"Appolo Hospital"
    }
}
let duplicateObj={...orginalObj};
duplicateObj.address.area="Bhagya-Nagar , Tank bund road";
console.log(duplicateObj.address.area);
console.log(orginalObj.address.area);