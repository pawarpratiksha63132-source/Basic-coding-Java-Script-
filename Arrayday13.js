console.log("reverse an array using a for loop");

let arr = [1, 2, 3, 8, 7, 96, 54];
let reversearr = [];
for (let i = arr.length-1; i>=0; i--){
      reversearr.push(arr[i]);
}
     console.log(reversearr); 



console.log("Merge 2 Arrays");

let arr1 = [1,2,3];
let arr2 = [4,5,6];  
let merged = [];

for (let i = 0; i < arr1.length; i++){
    merged.push(arr1[i]);
}
for (let i=0; i< arr2.length; i++){
    merged.push(arr2[i]);
}
console.log(merged);




console.log("search the indexes");

let Arr = [5 ,15, 19, 17, 37, 54];
let a = 17;
let ar=[]
for (let i=0; i < Arr.length; i++){
    if (a==Arr[i]){
       ar.push(Arr[i])
       console.log(ar)
console.log(i,Arr[i]);

    }
}



console.log(" include() in Array method ");
let Arr1 = [1, 5, 7, 19, 24, 36, 57];
let ans= Arr1.includes(19);
 console.log(ans);


 
console.log(" remove duplicate element from the arrays ");
let Arr2 = [1, 2, 7, 2, 3, 4, 4, 6, 8];
let unique =[];
for (let i=0; i < Arr2.length; i++){
      if (!unique.includes(Arr2[i])){
      unique.push(Arr2[i]);
}
   }
console.log(unique); 