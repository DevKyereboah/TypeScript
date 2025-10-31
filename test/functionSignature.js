//let greet: Function;
//example 1
var greetAgains;
greetAgains = function (name, greeting) {
    console.log("".concat(name, " says ").concat(greeting));
};
//example 2
var calc;
calc = function (numOne, numTwo, action) {
    if (action === 'add') {
        return numOne + numTwo;
    }
    else {
        return numOne - numTwo;
    }
};
console.log(calc(10, 7, 'ad'));
//example 3
var logDetailss;
logDetailss = function (ninja) {
    console.log("".concat(ninja.name, " is ").concat(ninja.age, " year old"));
};
logDetailss({ name: "sarah", age: 30 });
