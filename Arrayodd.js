console.log("all even or odd from Array"); 

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];
let arr1 =[];
for (let i=0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
       arr1.push(arr[i]);

    }
} 
 console.log(arr1);


console.log("divisible by 3 from array");
let Arr = [5, 7, 3, 9, 27, 54];
let Arr1 =[];
for (let i=0; i < Arr.length; i++){
    if (Arr[i] % 3 == 0) {
        Arr1.push(Arr[i]); 
    }
}
console.log(Arr1);


