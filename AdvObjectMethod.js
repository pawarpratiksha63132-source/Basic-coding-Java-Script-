
// Object Method :--
// 1. how to print the object basic method syntax type.
let abc ={
    "name": "kenvi",
    "age" : 23,
    "proffession" : "Technical Trainer"
}
console.log(abc)
console.log(abc.name);



// 2. Get Object keys with value 
let abc1 = {
    "name": "kenvi",
    "age" : 23,
    "proffession" : "Technical Trainer"
}
console.log(Object.keys (abc1))
console.log(Object.values(abc1));



// 3. JSON String Method :--
// 1.(object to convert the one line String)  
let obj ={
    name : 'Kenvi',
    age : 23
}
console.log(JSON.stringify(obj))



// 2. String to convert the object 
let string ='{"name":"Kenvi","age":23}'
console.log(JSON.parse(string))