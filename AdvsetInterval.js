// setInterval :--
// start interval is at output show in 1mint by reapeat and repeat show
//  multiple time start not stop command
let ans = setInterval(()=>{
    console.log("Happy")
},1000)

// this program is not stop end command is stop.
//  loop commad is clearinterval dene ke bad yo sirf uss time loop tak chalega 

// clearinterval:-- is the stop loop perticular time me 1mint time space dekr 
// print hota hai or specific time deke ke bat us tak print hoke stop ho jata hai 
setTimeout(()=>{
    clearInterval(ans)
},6000)


// o/p is 5 times repeat a word "Happy" 
// and then 6th time has stope loop word