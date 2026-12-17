

let i = 1 ;
while (i <= 20) {
if (i % 3 == 0 ) {
 console.log(i+2);
}
i++;
}
 

let i1 = 1, mul = 1;
while (i <= 30) {
    if (i % 5 == 0) {
        mul = mul * i;  
    }
    i++;
}
console.log(mul);



let num = 8;
let I = 1, count = 0;

while (i <= num) {
    if (num % i == 0) {
        count++;
    }
    i++;
}

if (count == 2)
    console.log("Prime");
else
    console.log("Not Prime");



let a = 0, b = 2, ii = 1;  

while (i <= 6) {
    console.log(a);
    let c = a + b;
    a = b;
    b = c;
    i++;
}
