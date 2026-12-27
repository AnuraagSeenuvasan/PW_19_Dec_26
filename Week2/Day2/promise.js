/* Promise means i started the work now but i will get the result later
it has 3 states
pending= still working
resolved = success
rejected = failed */

let marks = 40

function getResult(){

    return new Promise((resolve,reject)=>{
        if(marks>35){
            resolve('passed')
        }else{
            reject('failed')
        }
    })
}

//console.log(getResult());

/* async means this function may take time to complete the task
it also allows using await inside the function 
await mean wait until the task is completed
after that go to next line
 */
async function progress(){

    try{
        const result = await getResult()
        console.log(result); 
    }catch(error){
console.log(error);

    };

}
progress()