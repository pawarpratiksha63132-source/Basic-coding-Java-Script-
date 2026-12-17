//  asynchronous operations:-- promises are objects used for handling asynchronus operations.
// there are 3 stages for promises pending, fulfilled and rejected. 
 let sum =(a,b)=>{
    let custume = new Promise((resolve,reject)=>{ //let custume tya jagi let ans ghetl te pn chalte 
        if (a+b>100){
            console.log("reject", reject)
        } else {
            console.log("resolve",resolve)
        }   
    })
    return custume
} 
// if i write in the code is sum number sum(56,7) 
// the their o/p is here are resolve.
 sum(65,88)
 .then((result)=>{
    console.log(result)
 })
 .catch((error)=>{
    console.log(error)
 })

//  output is reject. sum(65,88)
// 100 is not greater than other numbers. 