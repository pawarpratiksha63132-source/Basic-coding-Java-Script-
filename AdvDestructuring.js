const person = {
    Name : "John Doe",
    age : 30,
    profession : "Developer"
};
// Destructuring :--
const{Name,age,profession}=person
console.log(Name)
// console.log(profession)
// console.log(age)




// setInterval :--
// start interval is at output show in 1mint by reapeat and repeat show
//  multiple time start not stop command
let ans = setInterval(()=>{
    console.log("Happy")
},1000)

// clearinterval:-- is the stop loop perticular time me 1mint time space dekr 
setTimeout(()=>{ 
    clearInterval(ans) 
},6000)