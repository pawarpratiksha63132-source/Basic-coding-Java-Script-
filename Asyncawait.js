//A Promise is an object that represents the result of an 
// asynchronous operation which may complete in the future.

function abc (a,b){
    let ans=new Promise((resolve,reject)=>{
        if (a+b<100){ //less than ya grater than = lahan mothi konti sankhya gheychi he <> yavr depend aahe.
            console.log("reject",reject)
        }
        else {
            console.log("resolve",resolve)
        }
    })
    return ans
}

// async is a keyword used before a function to make it asynchronous.
// It means the function will run without blocking other code.
async function Trail(){  
    try{  
        let ans = await abc(67,7)   
        console.log(ans)  
    }
    catch(err){
        console.log(err)  
    }
}
Trail()  