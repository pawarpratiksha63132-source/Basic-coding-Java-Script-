console.log("even and odd num 20 to 40");
for (let i=20; i<=40; i++) {
    if (i % 2 == 0) {

        console.log(i + "even");
    } else {

        console.log(i + "odd");
    }
}

console.log("print nums divisible by 3 between 15 to 85");
for (let i=15; i<=85; i++) {
    if (i % 3 == 0 ){
       console.log(i);

    }
}

console.log("print the nums divisible by 3 and 5");
for (let i=1; i<=100; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
        console.log(i);
    }
}


console.log("print table is 5");
let num = 5;
for (let i=1; i<=10; i++) {

    console.log(`${num}*${i} = ${num * i}`);

} 

console.log("print fizzbuzz num is divisible by 3 print fizz,");
console.log("if the num is divisible by 5 print buzz and num is divisible by both num print fizzbuzz");

for (let i=1; i<=50; i++) {

    if (i % 3 == 0 && i % 5 == 0){
         console.log("FizzBuzz");
    } 
    else if (i % 3 == 0) {
       console.log("Fizz");
    }
    else if (i % 5 == 0) {
        console.log("Buzz");
    }
    else {
        console.log(i); 
    }
} 






