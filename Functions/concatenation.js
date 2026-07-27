//Concatenate : Joining or merging two or more variables 
/* in JS we can concatenate using '+' and ','
1."+" can do concatenation cum addition 
2.Number + Number= Addition
3. Number + string= Concatenation
4. Number + Boolean = Addition
Number + Null= addition
Number + Undefined = NaN (Not A Number)  ```*/

//```Number + Number=Addition
//number+string=concatenation
//Number + boolean=addition
//Number+ Undefined= nAn
//Number+ Null= addition

console.log(100+2010);
console.log(100+"hello");
console.log(100+true);
console.log(100+ undefined);


//string+Number=Concat
//string+string= concat
//string+boolean=concat
//string+ null= concat
//string+Undefined concat

console.log("hello"+100);
console.log("hello"+"CID");
console.log("hello"+true);
console.log("hello"+undefined);
console.log("hello"+false );
console.log("hello"+12.0);

//
//bool+number=add
//bool+string=concat
//bool+bool=addition
//bool+null=addition
//bool+undefined= NaN
//
console.log(true+120);
console.log(true+"lalit");
console.log(true+false);
console.log(true+undefined);
console.log(true+null);

//
//null+ Number=add
//null+string= concat
//null+bool=add
//null+null=add
//null+Undefined=NaN
//```
console.log(null+100);
console.log(null+"hello");
console.log(null+false);
console.log(null+null);
console.log(null+undefined);

//```
//Undefined+ nUMBER=ADD
//Undefined+ String= Concat
//Undefined+ Null=NaN
//Undefined+ Undefined=NaN
//```
console.log(undefined+1);
console.log(undefined+"h");
console.log(undefined+null);
console.log(undefined+undefined);