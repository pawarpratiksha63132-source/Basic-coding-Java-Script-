// Rest Operator :-- use to the function parameters.    
function abc (...number){
    console.log(number)
}
abc(1,2,3,4,5,6,7,8,9,10)


// ex.1 :-- sum of numbers by using rest operator. 
function sumAll(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num ;
     }
   return sum;
} 

console.log(sumAll(1, 2, 3, 4,));   
// console.log(sum(1, 2, 3, 4));



// ex.2 : sum the number of rest operator.
function sum (...num) {
    console.log(num)
}
sum(1, 2, 3, 4);