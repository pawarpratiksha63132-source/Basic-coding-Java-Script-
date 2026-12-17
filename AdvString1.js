// String Method :-

// CharAt method :-- string varing  "9" position varul letter 9 num cha 
// index cha konta letter aahe te sangte o/p- "9" vr e ha letter aahe.
let str = 'Thakkar kenvi';
let Ans = (str.charAt(9))
console.log(Ans);



// indexOf :-- string varil leter "r" ha kontya index vr aahe te sangte. 
let Str = 'hello world!';
let result = Str.indexOf("r")
console.log(result);



// Replace :--  string madhil word la replace krun dusra word add krne jas ki 
// "pratiksha" chya jagi "kenvi" ha word replace hoil 
let str1 = "i am pratiksha"
console.log(str1.replace("pratiksha","Kenvi"));



// trim :-- Starting amd ending space also remove 
let Str1 = " i am Pratiksha ";
console.log(Str1.length) 
console.log(Str1.trim().length);



// Substring :-- string madhun short string remove side krnyasathi substring vapartat 
// mhanje long string madhun short string choti string baher output la yete 
// (4,18) ha string index num aahe 4 pasun te 18 parant index aslela string
//  mothya string madhun baher yeil 
let String = "i am Pratiksha pawar";
console.log(String.substring(2,14));   
console.log(String.substring(4,19));