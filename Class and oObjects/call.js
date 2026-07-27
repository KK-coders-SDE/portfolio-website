//calling the function using apply(), bind(),call()
/*let person1={

    name:"koushik",
    course:"FSP",
    ContactNumber:9966707315,
    area:"Panjagutta"
    }
let person2={
    name:"vishnu",
    course:"Manual tester",
    ContactNumber:9966707315,
    area:"Panjagutta"
    }
let person3={
    name:"Lokinayak",
    course:"data scientist",
    ContactNumber:9966707315,
    area:"Panjagutta"
    }
let person4={
    name:"Lodu-lalit",
    course:"FSP",
    ContactNumber:9966707315,
    area:"Panjagutta"
    }
let person5={
    name:"shiva",
    course:null,
    ContactNumber:9966707315,
    area:"Panjagutta"
    }
function printDetails(pincode){
console.log(`${this.name} course :${this.course}
  area is ${this.area}  ` 
);}
//call()

printDetails.call(person1,500029);
printDetails.call(person2,500030)
printDetails.call(person3,500040)
printDetails.call(person4,500021)
printDetails.call(person5,50001)

//using apply() method 
printDetails.apply(person1,[500029] );
printDetails.apply(person2,[500030] )
printDetails.apply(person3,[500040] )
printDetails.apply(person4,[500021] )
printDetails.apply(person5,[50001 ] )

//using bind()
console.log("using Binding method bind()");
printDetails.bind(person1,[500029] );
printDetails.bind(person2,[500030] )
printDetails.bind(person3,[500040] )
printDetails.bind(person4,[500021] )
printDetails.bind(person5,[50001 ] )*/



let student1 = {
  name: 'Somesh Kumar',
  course: 'DevOPS',
  marks: [55, 90, 49]
};

let student2 = {
  name: 'Rajesh Singh',
  course: 'FJP',
  marks: [89, 90, 49]
};

let student3 = {
  name: 'Vishnu',
  course: 'FSP',
  marks: [55, 90, 79]
};

// Function to calculate total marks
function totalMarks(student) {
  let total = 0;
  for (let i = 0; i < student.marks.length; i++) {
    total += student.marks[i];
  }
  console.log(`${student.name} (${student.course}) total marks = ${total}`);
}

// Call function for each student
totalMarks(student1);
totalMarks(student2);
totalMarks(student3);
