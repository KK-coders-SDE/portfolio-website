// ✅ Object 1: personality
//let personality = {
//    name: 'Koushik',
//    id: 101,
//    area: {
//        address: function () {
//            console.log(`${this.name} address is panjagutta`);
//        }
//    }
//};

// This will print "undefined address is panjagutta"
// because 'this' refers to 'area', not 'personality'
//personality.area.address();


// ✅ Object 2: person2 (fixed syntax)
/*let person2 = {
    id: "1abd0501",
    name: "lalit kumar",
    contact_Number: 1234567890,
    address: {
        area: function () {
            let pincode = 500029;
            let addressblock = "1-2-305";
            console.log(`name is ${this.name}, id is ${this.id}`);
        }
    }
};

// This will also print "undefined, id is undefined"
// because 'this' refers to 'address', not 'person2'
person2.address.area();


// ✅ Correct way to access parent properties
let person3 = {
    id: "1xyz0501",
    name: "Ravi Kumar",
    contact_Number: 9876543210,
    address: {
        area: function () {
            console.log(`name is ${person3.name}, id is ${person3.id}`);
        }
    }
};

// This correctly prints "name is Ravi Kumar, id is 1xyz0501"
person3.address.area();
*/
let person1 = {
    id: "1ABD0502",
    name: "Vishnu",
    DOB: '18-08-26',
    contactnumber: 122334884322,
    address: {
        area: function () {
            console.log(`My name is ${person1.name} with My Id: ${person1.id}, my DOB is ${person1.DOB}`);
        }
    }
};

person1.address.area();
console.log(person1.address);