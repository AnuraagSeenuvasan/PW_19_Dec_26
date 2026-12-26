/* Array is collection of element of similar datatype or heterogeneous data type
array is non primitive datatype */

/* let name = 'yuva'
let age = 30
let isEmployed = true */
//index     0          1    2
let arr = ['yuvarani',30,true]
//length    1          2    3
//length - no of elements present in the array
console.log(arr.length); //3

//print the specific element using index
console.log(arr[0]);

//print the undefined index
console.log(arr[3]); //undefined

//add element to the array
arr[3] = 'welcome'
console.log(arr); //[ 'yuvarani', 30, true, 'welcome' ]

//change the element in the array
arr[1] = 31
console.log(arr); //[ 'yuvarani', 31, true, 'welcome' ]

//push() => used to add one or more element at the end of the array
console.log(arr.push(undefined, 'playwright')); //6
console.log(arr); //[ 'yuvarani', 31, true, 'welcome', undefined, 'playwright' ]

//pop() => used to remove 1 element at the end of the array
let poppedarray = arr.pop()
console.log(poppedarray); //playwright
console.log(arr); //[ 'yuvarani', 31, true, 'welcome', undefined ]

//unshift() => add one or more elements to the beginning of the array
let unshiftedarray = arr.unshift('mango',100)
console.log(unshiftedarray); //7
console.log(arr); //[ 'mango', 100, 'yuvarani', 31, true, 'welcome', undefined ]

//shift() => removes 1 element at the beginning of the array
let shiftedarray = arr.shift()
console.log(shiftedarray); //mango
console.log(arr); //[ 100, 'yuvarani', 31, true, 'welcome', undefined ]

//slice() => extracts the portion of the array but it will not alter or 
//modify the existing array
let slicedArray = arr.slice()
console.log(slicedArray); //[ 100, 'yuvarani', 31, true, 'welcome', undefined ]
console.log(arr.slice(1,4)); //[ 'yuvarani', 31, true ]
console.log(arr);//[ 100, 'yuvarani', 31, true, 'welcome', undefined ]


//splice() => add element, delete elements from the array
//splice method modifies the original array

//splice(startindex, deletcount, iteam1,iteam2...)
//[ 100, 'yuvarani', 31, true, 'welcome', undefined ]
let splicedArray = arr.splice(2,3)
console.log(splicedArray);//[31, true, 'welcome']
console.log(arr);//[ 100, 'yuvarani', undefined ]

let splicedArray1 = arr.splice(1,1,'sanjeev','dhivya')
console.log(splicedArray1); //[ 'yuvarani' ]
console.log(arr); //[ 100, 'sanjeev', 'dhivya', undefined ]
//sort() = arranges array elements based on unicode values by default ()
let num  = [6,8,2,4,1]
console.log(num.sort()); //[ 1, 2, 4, 6, 8 ]

let num1 = [5000,21,100,4]
console.log(num1.sort()); //[ 100, 21, 4, 5000 ]

//ascending order
console.log(num1.sort((a,b)=>a-b)); //[ 4, 21, 100, 5000 ]

//descending order
console.log(num1.sort((a,b)=>b-a)); //[ 5000, 100, 21, 4 ]


let madhu = [100,110,250,268]
console.log(madhu.includes(268)); //true

console.log(madhu.reverse());
console.log(madhu);
 //[ 268, 250, 110, 100 ]

//join() => vonvert array into string
console.log(madhu.join()); //268,250,110,100
let newarray =madhu.join('-').split()
console.log(newarray); //[ '268-250-110-100' ]

console.log(madhu);













 













