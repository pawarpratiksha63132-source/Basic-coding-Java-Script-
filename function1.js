


function say(name) {
   console.log('Hello',name);  
}
say('Pratiksha'); 





function calculator(a, b, operator){
    if (operator === "+"){
        console.log(a+b);
    }
    else if (operator === "-"){
        console.log(a-b);
    }
    else if (operator === "*"){
        console.log(a*b);
    }
    else if (operator === "/"){  
        console.log(a/b);
    } 
    else {
        console.log("Invalid operator");
    }
}
calculator(10, 5, "+");  




function factorial(n){
    let fact = 1;
    for (let i=1; i<=n; i++){
        fact = fact * i ;
    }
    return fact;
}
console.log(factorial(5)); 





function largestnum(array){
    let largenum = array[0]
    for(i = 0; i<array.length; i++){
        if (array[i]>largenum){
            largenum = array[i] 
        }
    }
    console.log(largenum)
}
largestnum([1,2,3,4,5,6,91,89])





function nthlargest(arr, n){  
    arr.sort((a,b)=> b-a);
    return arr [n-1];
}
let num =[10, 5, 20, 8, 15];
console.log(nthlargest(num,2)) 




 function longestWord(str){ 
    let words = str.split(" ");
    let longest = "";

    for(let word of words) {
        if(word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
    
 }
    console.log(longestWord("I am learning javascript programming"));   



  

function countVowels(str){
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let ch of str) {
        if (vowels.includes(ch)) {
            count++;

        }
    }
    return count;
}
console.log(countVowels("I am learning javascript"));