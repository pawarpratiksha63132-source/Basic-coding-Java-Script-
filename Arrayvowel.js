console.log("print vowels from the Array");

let arr = ['a','k','e','c','i','d','o','g'];
let vowel = [];
for (let i=0; i < arr.length; i++) {
    if (arr[i] == 'a' || arr[i] == 'e' || arr[i] == 'i' || arr[i] == 'o' || arr[i] == 'u' ) {

        vowel.push(arr[i]);
    }
}
console.log(vowel);



console.log("Sum of elements in Array");
let arr1 = [1,2,3,4,5];
let sum = 0;

for(let i=0; i < arr1.length; i++){
    sum = sum + (arr1[i]);
}
console.log(sum); 


console.log("find min or max elements from the array");
let Arr = [1,5,9,25,27];
let max = Arr[0];
let min = Arr[0];
for( let i=0; i < Arr.length; i++){
    if (Arr[i] > max){ 
        max = Arr[i];
    } 
    if (Arr[i] < min){
        min = Arr[i];
    }
     
}
 console.log("min =",max);
 console.log("max =",min);      