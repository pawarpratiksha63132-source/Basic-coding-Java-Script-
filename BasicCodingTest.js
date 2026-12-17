
let marks=45;
if (marks >= 90){
    console.log("Grade A");
} else if (marks >= 80){
    console.log("Grade B");
} else if (marks >= 60){
    console.log("Grade C");
} else if (marks >= 40){
    console.log("Grade D");
} else {
    console.log("grade F");

}
 


let num = 9;
let num1 = 22;
let operator = "*";

switch(operator) {
    case "+":
        console.log("Addition = " + (num + num1));
        break;
        case "-":
            console.log("Substraction = "+ (num - num1));
            break;
            case "*":
                console.log("Multiplication = "+ (num * num1));
                break;
                case "/":
                    console.log("Division = " + (num / num1));
                    break;
                    default :
                    console.log("Invalid Operator");
}




let Num = 20;
for (let i=1; i<=Num; i++){
    if (Num % i === 0) {
        console.log(i);
    }
}




let Num1 = 17;
let isPrime = true;

if (Num1 <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < Num1; i++) {
        if (Num1 % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log("Prime Number");
} else {
    console.log("Not a Prime Number");
}




let n = 10;
let a = 0, b = 1, i = 1;

while (i <= n) {
    console.log(a);
    let c = a + b;
    a = b;
    b = c;    
    i++;
}




let arr = [2,8,9,4,5,65]; 
let max = arr[0];
let min = arr[0];
for (let i=0; i < arr.length; i++){
    if (arr[i]> max){
        max = arr[i];
    }
    if (arr[i] < min){
        min = arr[i];

    }
}
console.log("min =",max);
console.log("max =",min);



let Arr= [2,5,7,35,98,66,1];
let element = 35;
let ar =[];
for (let i=0; i<Arr.length; i++){
    if (element==Arr[i]){
          ar.push(Arr[i])
          console.log(i,Arr[i]);
          
    }
}



let str = "my name is pritiksha";
let vowels = 0;
let consonants = 0;
for (let ch of str){
    if (ch >= 'a'&& ch <= 'z'){
        if ('aeiou'.includes(ch)){
            vowels++;
        }else{
            consonants++;
        }
    }
}
console.log("vowels :", vowels);
console.log("consonants :",consonants);





let str1 = "level";
let rev = str1.split("").reverse().join("");

if (rev===str1)
    console.log("palindrome");
else 
    console.log("not palindrome");





function nthlargest(arr,n) {
    arr.sort((a,b)=> b-a);
    return arr [n-1];
}
let Numbers =[22,4,65,21,7];
console.log(nthlargest(Numbers,3))
