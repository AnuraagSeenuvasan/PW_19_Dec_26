//Named function/function declaration

launchBrowser('chrome')
function launchBrowser(browserName) {
    console.log(`launched ${browserName} browser`);
}

//launchBrowser('chrome')


//Function Expression (Anonymous function)
//A function without name , stored inside a variable
//login() // Cannot access 'login' before initialization
let login1 = function(){
console.log('Login successful');

}

login1()

//arrow function

let add = (a,b)=>a+b
console.log(add(3,4));

let funArrow = ()=>{
    console.log('Hello team i am an arrow function');
    
}
funArrow()

let getTotalPrice = (price,tax)=>price+tax
console.log(getTotalPrice(1000,25))

//call back function

/* A callback is a function passed as an argument to another function
and it's executed later after some task is completed
 */


// function login(enterusername, enterpassword) {
//     console.log('login was successfull');
    
//     enterusername()
//     enterpassword()
// }

// function enterusername(){
//     console.log('entered username');
    
// }
//  function enterpassword(){
//     console.log('entered password');
    
//  }

//  login(enterusername,enterpassword)

 //call hell
 //when call back are nested inside callbacks again and again, code becomes difficult to read 
 // and maintain to overcome callback hell in modern JS we use promise and async/await 

 function login(enterusername) {
    console.log('login was successfull');
    
    enterusername(enterpassword)
    
}

function enterusername(enterpassword){
    console.log('entered username');
    enterpassword(welcome)
    
}
 function enterpassword(welcome){
    console.log('entered password');
    welcome()
 }

 function welcome(){
    console.log('welcome page dispalyed');
    
 }
login(enterusername)
 

//  login(()=>{
//     enterusername(()=>{
//         enterpassword(()=>{
//             welcome()
//         })
//     })})


