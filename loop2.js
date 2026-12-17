let sum = 0;
for (let i=1; i<=10; i++){
    sum = sum + i;
}
console.log("sum from 1 to 10 =",sum);


let Sum = 0;
for (let i=1; i<=10; i++){
    if (i % 2== 0) {
        sum = sum + i;
    }
}
console.log("sum of even number from=",sum);



let product = 1;
for (let i=1; i<=10; i++){
    if (i % 2 != 0) {
        product = product * i;
    }
}
console.log("multiplication of odd numbers from",product);



let Product = 1;
for (let i = 1; i<= 10; i++){
    if (i % 5 == 0) {
        product = product * i;

    }
}
console.log("multiplication of numbers divisible by 5 ",product); 




let num = 5;
let fact =1;

for (let i=1; i<=num; i++){
    fact = fact * i;
}
console.log("factorial of",num,"=",fact);  