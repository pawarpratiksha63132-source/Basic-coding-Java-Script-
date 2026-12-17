let arr=[1,2,3,4,5]
// for of:-- it returns the element.

for (let i of arr){
    console.log(i)
}



let arr1=[3,5,7,8,9]
// for in :-- it returns the index of the element.

for(let i in arr1 ){
    console.log(i)
}



let arr2=[1,2,3,4,5]

// map :--- it performs the operation for all the elemet.

let ans=arr2.map((val)=>{
 // multiplication product (1*1)
//  return val*val 
//  divided by 2 for value (2*value)  
return val*2
})
console.log(ans)




let Arr=[1,2,3,4,5,6,7,8,9,10]

// for Each:-- for Each method is use to traversing element in array.
// It allows to perform operations on each element without need for a traditional for loop.

Arr.forEach((val)=>{
    console.log(val)
})




let Arr1 = [1,2,5,6,8,3,9,34]
// Find :-- method in Array
// Find:-- Returns the first element which satisfies the condition. 

let result = Arr1.find((val)=>{
    return val>5
})
console.log(result) 



let Arr2 = [1,2,5,6,8,3,9,34]
// Filter method 
// Filter:-- Returns all the element which satisfies the condition in array form.
let ans1 = Arr2.filter((val)=>{
    return val>5
});
console.log(ans1);



