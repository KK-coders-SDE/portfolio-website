### SELF INVOKING FUNCTIONS/ IMMEDIATELY INVOKING FUNCTIONS (SFE/IIF)
-- Functions which is executed immediately after declaration . and executes only Once ..
-- we can't store SIF iNTO A variable . if we attempt to do that it's return value
 is stored .
 -- Main advantage is to avoid Global Namespace Pollution
 Note: 
 remember as a developer we should avoid taking more number of global variables . if we take 
 they can be accessed from outside..
 But if we wrap that code inside SIF then No One can access from outside

 ex : 
 ``` javascript
 (function fun1(){
    console.log('function1 executed');
    return 100;
 })()
 