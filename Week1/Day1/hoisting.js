/* hoisting is JS default behaviour of moving variables and 
function declaration to the top of their scope before the code is executed */

//var is hoisted and if you access it before initalized, JS return undefined

console.log(x);

var x = 10
console.log(x);
/* internally
var x
console.log(x)
x = 10 */

//let is hoisted but cannot be accessed before initialization,
//reference error, hoisting takes place but throws reference error

//console.log(y); //ReferenceError: Cannot access 'y' before initialization

let y = 20

/* internally
let y
console.log(y)
y=20 */

//(TDZ)temporal dead zone: time period btw variable declaration and
//value assignment to the variable

//console.log(z); //ReferenceError: Cannot access 'z' before initialization

const z = 30

//function -> function is a reusable block of code that performs a specific task
//when it's called

function greet(){ //a,b is parameters
    let a= 5
    let b = 8
console.log(a+b); // function body

}

//greet(2,4)
greet()