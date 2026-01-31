/*
Consider the following code:
console.log(a);
console.log(b);
var a = 10;
let b = 20;
function test() {
  console.log(c);
  var c = 30;
}
test();

console.log(a) prints undefined because var a is hoisted and initialized to undefined.
console.log(b) throws a ReferenceError because let b is not hoisted in the same way as var.
Accessing it before initialization causes an error
Inside the function test, 
console.log(c) prints undefined because var c is hoisted within the function scope and initialized to undefined.
The value 30 is assigned only after the console.log statement,
so console.log(c) prints undefined.
*/
//corrected code
var a = 10;
let b = 20;

console.log(a);
console.log(b);

function test() {
    var c = 30;
    console.log(c);
}

test();
