
// long Array  sconvert to short Array.
// start or end index wise show the  new Array.
  let arr1 =[1,4,7,4,6,8,9,6,7,78,65,90,76,54]
  let Ans1= arr1.slice(4,9);
  console.log(Ans1);


// Splice :-- It enables to add, remove or replace elements from any index. It modifis original array. 
// 1. "If i can remove some inbetween element then i can use splice"
let arr = [2,3,1,4,5,6,6,7,8,11,13,3];
arr.splice(3,3); //(index of element , no of element that i can remove like 1,2,3)
console.log(arr);


// 2. If i can add some element then
let Arr = [2,3,1,4,5,6,6,7,8,11,13,3];
 Arr.splice(3,0,11)
 console.log(Arr);


//  3. If I can replace some element then. 
let Arr1 = [2,3,1,4,5,6,6,7,8,11,13,3];
Arr1.splice(3,1,11)
console.log(Arr1);

// 4. If I can remove 2 element then. 
let Arr2 = [2,3,1,4,5,6,6,7,8,11,13,3];
Arr2.splice(3,2,11,12)
console.log(Arr2);
