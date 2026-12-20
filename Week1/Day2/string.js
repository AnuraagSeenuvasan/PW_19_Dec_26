//string literal -assigning the value directly to the variable
//string object =create a string object using the new String() constructor

let companyName ='testleaf' //1000
let firstName = 'testleaf1'  //1001

console.log(companyName === firstName);

//string object => compare the object reference

let companyName1 = new String('testleaf') //1001
let firstName1 = new String('testleaf') //1002

console.log(companyName1 === firstName1); //false (different memory)

//escape sequences

let testEsc = "it's a \n regression \t testing"

/* meaning
\' ->single quote
\n -> new line
\t -> tab space */


console.log(testEsc);

//concatenation

let testCase = 'create a new lead'
let testCaseId = 123

let result = testCaseId + " - " + testCase
console.log(result);

//template literal `${}`

let x = 10

let output = `There are ${x} testcases`
console.log(output);

let browser = 'chrome'
console.log(`Launching ${browser} browser`);



