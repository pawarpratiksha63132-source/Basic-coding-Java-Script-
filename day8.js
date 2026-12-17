console.log("square of number form 1 to 20");
for(let i=1; i<=20; i++) {

    console.log("square of" , i , "=" , i * i);
} 



console.log("fibonacci series");
let num = 10; 
let a=0, b=1;

console.log(a);   
console.log(b);

for (let i=3; i<=num; i++) {

    let c=a+b;
    console.log(c);
    a=b;  
    b=c;
}


console.log("factors of the given number");

let num2 = 15;
console.log("fctors of", num2 , ":"); 

for (let i=1; i<=num2; i++){

    if (num2 % i== 0) {
        console.log(i);
    }
}


console.log("prime number");
let num1 = 7;
let isprime = true;

if (num <=1){
  isprime = false;
} else {

    for (let i = 2; i<num; i++){

        if (num % i == 0){
            isprime = false;
            break;
        }
    }
}
if (isprime) {
    console.log(num,"is a prime number");
} else {
    console.log(num,"is not a prime number");
} 