// 1. Find all the strings whose lenght is greater than 5.
// use arow function(=>) is a arrow fnction. 
let words=["Apple","Banana","Cat","Elephant","Dog"]
let ans= words.filter((words)=>{
    return words.length > 5;
});
console.log(ans);

//2. find the occurrence of the number divisible by 5.
let number=[7,10,8,15,20,25,30];
 let result = number.find((num)=>{ 
    return num % 5 === 0;
 });

 console.log(result);

//  3. Find the first nagative number from the array.
let numbers = [5,3,8,-2,7,-10,6];
