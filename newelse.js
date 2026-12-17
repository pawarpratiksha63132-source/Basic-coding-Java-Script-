let x = 10;
let y = 20;
let z = 30;
if (x > y && y > z){
    console.log("x is the largest");
} else if (y > x && y > z) {
    console.log("y is the largest ");
} else {
    console.log("z is the largest ");
}



let ch = 'b';
if (ch == 'a' || ch == 'e' || ch == 'i'|| ch == 'o'|| ch == 'u' ||
    ch == 'A'|| ch == 'E'|| ch == 'I'|| ch == 'O' || ch == 'U') {

        console.log("It is a Vowel");
    } else {

        console.log("It is a Consonant");
    }




    let a = 3;
    let b = 4;
    let c = 5;
    if (a+b>c && a+c>b && b+c>a) {
        console.log("it is a valid triangle");
    } else { 
           console.log("it is not a valid triangle"); 
        }


        

let p = 10;
let q = 20;
let operator = "+";
if (operator == "+") {
    console.log("Addition =",a+b);
} 
else if (operator == "-") {
    console.log("subtraction =",a-b);
} 
else if (operator == "*"){
    console.log("multiplication =",a*b);
} 
else if (operator == "/"){
    console.log("Division =",a/b); 
} 
   else {

    console.log("invalid operator");
   }   


   
   let r=9;
   
  let result = x % 2 == 0 ? "even":"odd"; 
   console.log(result);