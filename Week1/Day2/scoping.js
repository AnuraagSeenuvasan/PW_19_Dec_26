//scope defines where a variable is accessible in your code

//global scope can be accessed anywhere

let y = 60
var a = 10

function test(){
    console.log(a);
    console.log(y); 
    
}
test()
console.log(y);

//var is function scope 

function demo(){
    var x = 20
    console.log('accessing x inside the function',x);

    if(true){
let z = 50
const c = 30
console.log('Accessing z inside the block',z);
console.log('Accessing c inside the block',c);
console.log('Accessing x inside the block',x);
}
console.log('Accessing z inside the function and outside the block'+ z);//ReferenceError: z is not defined

    
}

demo()
//console.log('accessing x outside the function',x); //ReferenceError: x is not defined

//let and const is block scope {}

