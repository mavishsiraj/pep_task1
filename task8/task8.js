/*
Problem statement 8: Predict Output and explain its output reason
sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
var sayHi = function () {
  console.log("Hi");
};
predicted output: Hello
TypeError: sayHi is not a function
whhy sayHello works because function declarations are hoisted completely, 
meaning both the declaration and definition are moved to the top of their scope during the compilation phase.
 Therefore, sayHello is available for use before its actual declaration in the code.
sayHi throws a TypeError because var declarations are hoisted, but their assignments are not.
This means that the variable sayHi is hoisted and initialized to undefined at the top of its scope.
 When the code tries to invoke sayHi as a function before its assignment, it results in a TypeError since undefined is not callable.
*/