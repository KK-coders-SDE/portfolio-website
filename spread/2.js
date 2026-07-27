// 🔹 Shallow Copy Example
let original = [[1, 2, 3, 4], 4, 6, 7, 8, 9];
let duplicate = [...original]; // shallow copy

duplicate[0][0] = 99; // change nested array value
console.log("Original:", original[0][0]); // 99 (affected)
console.log("Duplicate:", duplicate[0][0]); // 99

// 🔹 Shallow Copy Object Example
let originalObj = {
    name: "MS-D",
    address: {
        area: "Appolo Hospital"
    }
};

let duplicateObj = { ...originalObj }; // shallow copy
duplicateObj.address.area = "Bhagya-Nagar, Tank Bund Road";

console.log("DuplicateObj:", duplicateObj.address.area);
console.log("OriginalObj:", originalObj.address.area); // affected

// 🔹 Deep Copy Example (manual way, no JSON)
let deepCopyObj = {
    name: originalObj.name,
    address: {
        area: originalObj.address.area // create new nested object
    }
};

deepCopyObj.address.area = "Secunderabad, Paradise Circle";

console.log("DeepCopyObj:", deepCopyObj.address.area);
console.log("OriginalObj (unchanged):", originalObj.address.area);
