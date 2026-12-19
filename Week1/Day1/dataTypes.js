/* Datatypes-> specify the types of data the variable is holding
1. primitive datatypes : in build datatypes, once created cannot be changed
so we say it has immutable
number
string
boolean
undefined
null
bigint
*/

//variable declaration
var companyName

//value Assignment to the variable
companyName = 'Testleaf'
companyName = 34567

//this is called declaration + initialization in a single statement
//number => whole number, float,decimal
var phoneNumber = 678987567
var num = 0.5
console.log(phoneNumber);
console.log(num);
console.log(typeof num);


//string - represented using '', "", ``(the key above your tab key - backticks)

var name ='Yuvarani@12'
console.log(empName);
console.log(accout);

console.log(typeof empName);


//boolean -> either it can be true or false
var hasPlaywright = true
console.log(hasPlaywright);
console.log(typeof hasPlaywright);


//undefined => undefined means a value has not been assigned yet and may be 
//assigned later at runtime

var accountNumber
console.log(accountNumber)
console.log(typeof accountNumber);


//null => null means the value is intentionally set to no value or empty

var landLine = null
console.log(landLine);
console.log(typeof landLine);


//bigint =>bigint is used to store very large number beyond js's number limit
/* 
JavaScript number safe range is from -(2^53 - 1) to (2^53 - 1)
-9007199254740991 to 9007199254740991 */

var transactionId = 1234562345678876544n
console.log(transactionId);
console.log(typeof transactionId);



