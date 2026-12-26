//string properties and methods

//length starts from 1,2,,3...

let course1 = 'automation playwright' //
console.log(`The length of the string is ${course1.length}`);

//charAt() - Returns the character at the specified index.
console.log(`The charAt of 3 of the string is ${course1.charAt(3)}`); //y

//indexOf()
console.log(`The index of a of the string is ${course1.indexOf('a',6)}`);

//slice()
let course = 'playwright'

//index => 0,1,2,....
//negative index =>t: -1, h : -2, g: -3 ....
console.log(course.slice(2,5)); //ayw
console.log(course.slice(4,-2)); //wrig

let orderId = 'ORD12345'
let id = orderId.slice(3)
console.log(id);

console.log(course.slice(5,2)); //""

console.log(course.slice(3,13));



/* Notes slice:
start index is included and end index is not included(optional)
start index is greater than end index  it give empty string ""
negative index is allowed
*/

//let course = 'playwright'
//substring()
console.log(course.substring(2,5))//ayw

console.log(course.substring(5,2));//automatically swaps it behaves like(2,5)

console.log(course.substring(-2,5)); //treats negative index as 0 // playw

console.log(course.substring(2,13));









