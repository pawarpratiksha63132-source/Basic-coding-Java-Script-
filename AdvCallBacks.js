// ak function me or ak function add krne call krna 
//  this is for callbacks. add,sum and addcomplete.
// first of all the call foe friest function call is a+b and then 
// Addcomplete print the output. 
let sum =(a,b,addcomplete)=>{
    console.log(a+b)
    addcomplete()
}
let addcomplete=()=>{
    console.log("addcomplete")
}
sum(4,5,addcomplete)

