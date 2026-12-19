//var allows redeclaration and reassignment
//var , let and const -> keywords used to declare a variable

//var=> allows both redeclaration and reassignment

var product = 'mobile' //declaration
var product = 'laptop' //redeclaration / reinitalization in asingle statement

console.log(product); //laptop
console.log(typeof product);

product = 'carryBag' //reassignment  => updating the new value is also allwed in var

console.log(product);

//let =>allows reassignment but redeclaration is not allowed

let quantity = 1

//let quantity = 2//(redeclaration is not allowed)

quantity = 4 //reassignment is allowed

console.log(quantity);
console.log(typeof quantity);

//const

const price = 4000

//const price = 2000(redeclaration is not allowed)
price = 6000 //(reassignment is not allowed)
//TypeError: Assignment to constant variable.
console.log(price);





