
// Find Index :-- returns the index of the first element which satisfies the condition.

// ex.1;
const words = ["pen","pencil","bottle","spray"]
const Result = words.findIndex((word)=>word=="spray")
console.log(Result);


// ex.2;

let arr=[1,2,3,4,5]
let ans= arr.findIndex((val)=>{
    return val==4
})
console.log(ans);