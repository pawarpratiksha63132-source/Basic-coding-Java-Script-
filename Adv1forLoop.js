let arr=[4,3,2,7,8,9]

for (let i of arr){
    console.log(i)

}  



let arr1=[4,3,2,7,8,9]

// only print index 
for (let i in arr1){
    console.log(i)
}


// print with index and their value.....
for (let i in arr1){
    console.log(i, arr1[i]);
}



let Arr=[5,6,7,8,9,]

let ans= Arr.map((val)=>{
    // return val*val
    // return val*2
    // return val*3
    return val*5
})
console.log(ans)