
// console.log("2. Palindrome program");
// let str = "madam";
// let rev = str.split("").reverse().join("");

// if (rev===str)
//     console.log("palindrome");
// else 
//     console.log("not palindrome");





// console.log("3. print the number of vowels and consonants i a given string");
// let Str = "i am an indian".toLowerCase();
// let vowels = 0;
// let consonants = 0;   
// for (let ch of Str){
//     if (ch >= 'a' && ch <= 'z'){
//        if ("aeiou".includes(ch)){
//         vowels++;
//        }else{  
//         consonants++;
//        }
//     }
// }
// console.log("vowels :" , vowels);
// console.log("consonants :" , consonants);




// console.log(" 4. counrt and print the occurrences of a specific character in a given string ");
// let str1 = 'i am an indian';
// let chTofind = 'a';
// let count = 0;
// for (let ch of str1){
// if (ch === chTofind){
//     count++;
//   } 
// }
// console.log("character :", chTofind);
// console.log("Occurences :" , count);




console.log("5. Check if two Strings are anagrams or not");
let Str1 = "listen";
let Str2 = "silent";
 
let s1 = Str1.toLocaleLowerCase().split("").sort().join("");
 let s2 = Str2.toLocaleLowerCase().split("").sort().join("");

 if (s1===s2)
    console.log("Anagrams");
else 
    console.log("Not Anagrams");




let str1 = "listen";
let str2 = "silent";

str1 = str1.toLowerCase();
str2 = str2.toLowerCase();

if (str1.length !== str2.length) {
  console.log("Not Anagram");
} else {
  let count = {};
  let isAnagram = true;

  for (let ch of str1) {
    count[ch] = (count[ch] || 0) + 1;
  }

  for (let ch of str2) {
    if (!count[ch]) {
      isAnagram = false;
      break;
    }
    count[ch]--;
  }

  console.log(isAnagram ? "Anagram" : "Not Anagram");
}
