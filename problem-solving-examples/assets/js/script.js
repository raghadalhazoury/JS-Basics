// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str) {
    let word="";
    for (let i = str.length-1 ; i >=0 ; i--) {
           word+= str[i];
        
    }
    return word;
}
// testing
console.log(reverseString("raghad"));
console.log(reverseString("javascript"));
// ------------------


















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


function isPalindrome(name){
  let reverseWord= reverseString(name);
  if (name === reverseWord) {
    return true;
  }
  else{
    return false;
  }
}
// testing
 console.log(isPalindrome("level"));
 console.log(isPalindrome("live"));

//  ------------------------

















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

let numbers=[10,80,11,9,0];
function isMax(numbers) {
    let max=numbers[0];
    for (let i = 0; i< numbers.length; i++) {
       if (max<numbers[i]) {
           max=numbers[i];
       }
      
        
    }
     return max;
}
// tester
console.log(isMax([10,80,11,9,0]));
// ------------


















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(number) {
    let result=1;
    for (let i = 1; i <=number; i++) {
            result*=i;
        
    }
    return result;
}
console.log(factorial(3));
console.log(factorial(4));
console.log(factorial(5));
console.log(factorial(2));
// _______________________


















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)


function isPrime(num) {
    if (num<=1){
        return false;
    }
    for (let index = 2; index <num ; index++) {
        if (num % index==0) {
            return false
        }
        
    }
    return true;
}
console.log(isPrime(8));
// ___________________

















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]


function removeDuplication(array){
    let result=[];
    for (let i = 0; i < array.length; i++) {
        if (!result.includes(array[i])) {
           result.push(array[i]) ;
        }
        
    }
    return result;
}
console.log(removeDuplication([1,1,3,6,7,8]));

















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNumber(numbers) {
    for (let i = 0; i< 100; i++) {
      let found=false;
      for (let j = 0; j < numbers.length; j++) {
        if (numbers[j]===i) {
            found = true;
            break;
        }
        
      }
      if (found === false) {
        return i;
      }  
    }
}
// testing

console.log(findMissingNumber([0,1,2,3,4,6,7,8,9]));
console.log(findMissingNumber([1,2,3,4,5,6,7,8,9]));
console.log(findMissingNumber([0,1,2,3,4,5,6,7,8,9,10,11,12,14,15]));

















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(sentence) {
    let result = "";
    for (let i = 0; i < sentence.length; i++) {
       if (i===0 || sentence[i-1]===" ") {
         result+=sentence[i].toUpperCase();
       }else{
        result += sentence[i];
       }
      
    }
    return result;
}
// testing
console.log(capitalizeWords("hi raghad are you okay?"));
console.log(capitalizeWords("hello world from javascript"));
















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


function isAnagram(str1,str2){
  if (str1.length !== str2.length) {
    return false;
  }
  let used = [];
  for (let i = 0; i < str1.length; i++) {
    let char= str1[i];
    let found =false;
   for (let j = 0; j < str2.length; j++) {
     if (char ===str2[j] && used[j] !== true){
       used[j] = true;
       found = true;
       break;
     }
   }

}    return true;}

// testing
console.log(isAnagram("silent","listen"));
console.log(isAnagram("raghad", "rahaf"));
















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkAnArray(arr,size){
  let result =[];
  for (let i = 0; i < arr.length; i+=size) {
     let chunk = [];
     for (let j = i; j <i+ size && j<arr.length ; j++) {
       chunk.push(arr[j])
     }
     result.push(chunk);
  }
  return result;
}
// testing
console.log(chunkAnArray([1,2,3,4,5,6,7],3));



















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findPair(arr, target){
  for   (let i = 0; i < arr.length; i++) {
      for (let j = i+1; j < arr.length; j++) {
          if (arr[i] + arr[j] === target) {
            return [arr[i] ,arr[j]];
          }
      }
  }
  return [];
}
// testing
console.log(findPair([10,5,2,7,8,3],10));

















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function  rotateLeft(arr,n) {
  let result = [];

for (let i = n; i < arr.length; i++) {
       result.push(arr[i]);
}
for (let i = 0; i < n; i++) {
  result.push(arr[i]);
  
}
return result;
}

// testing:
console.log(rotateLeft([1,2,3,4,5],2));

















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
 function findIntersection(arr1,arr2) {
  let result=[];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
    if (arr1[i] === arr2[j]) {
      result.push(arr1[i]);
      break;
    }  
    } 
  }
  return result;
 }
//  testing:
console.log(findIntersection([2,3,7,9], [2,3,8,1]));


















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function  countFrequency(word) {
  let result={};
  for (let i = 0; i < word.length; i++) {
    if(result[word[i]]){
      result [word[i]]++;
    }else{
      result[word[i]]=1;
    }
  }
  return result;
}
// testing:


console.log(countFrequency("hello"));
console.log(countFrequency("aaabbb"));















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(arr) {
  let result=[];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      let nested = flattenArray(arr[i]);
      for (let j = 0; j < nested.length; j++) {
        result.push(nested[j]);
        
      }
      
    }else{
      result.push(arr[i]);
    }
    
  }
  return result;
}
// testing:
console.log(flattenArray([1,2,[5,9],[4,[5,0]]]));


















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"


function longestWord(sentence){
  let word ="" ;
  let longest="";
   for (let i = 0; i <= sentence.length; i++) {
     if(sentence[i] !== " " && i!==sentence.length){
     word+= sentence[i];
   }
   else{
     if(word.length >longest.length){
      longest=word;
     }
     word ="";
   }
}
return longest;
}

// testing:
console.log(longestWord("the quick brown fox jumped over the lazy dog"));

















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'


function frequentElement(arr) {
  let maxCount=0;
  let mostFrequentElement=arr[0];
    for (let i = 0; i < arr.length; i++) {
       let count=0;
       for (let j = 0; j < arr.length; j++) {
     if (arr[i] === arr[j]) {
      count++;
     } 
       }
         if(count > maxCount){
          maxCount=count;
          mostFrequentElement=arr[i];
         }
  }
  return mostFrequentElement;
}
// testing:
console.log(frequentElement([1,2,3,2,4,2,5,2,6,2]));

















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)


function sortByAge(arr) {

for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length- 1 - i; j++) {
        if (arr[j].age > arr[j + 1].age) {
            let temp = arr[j];
           arr[j] = arr[j + 1];
            arr[j + 1] = temp;
       }
    }
}
return arr;
}
let arr = [
{name: "raghad",age: 23},
{name: "rahaf",age: 20},
{name: "ranim",age: 25}
];
// testing:
console.log(sortByAge(arr));

















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)


function firstNonRepeating(str) {
for(let i = 0; i < str.length; i++) {
    let count = 0;
    for (let j = 0; j < str.length; j++) {

        if (str[i] === str[j]) {
            count++;
        }
    }

    if(count === 1) {
        return str[i];
    }
}

return null;
}
// testing:
console.log(firstNonRepeating("swiss"));
console.log(firstNonRepeating("aabbcc"));

// _______________________________________________________________________________________________














// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
let result = [];
for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            found = true;
        }
    }
    if (found === false) {
        result[result.length] = arr1[i];
    }
}
for (let i = 0; i < arr2.length; i++) {
    let found = false;

    for (let j = 0; j < arr1.length; j++) {
        if (arr2[i] === arr1[j]) {
            found = true;
        }
    }

    if (found === false) {
        result[result.length] = arr2[i];
    }
}
return result;
}
// testing:
console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));


// ______________________________________THE_END_______________________________________________//