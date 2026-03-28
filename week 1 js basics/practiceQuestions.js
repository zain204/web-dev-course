// reverse string 

function reverseString(str){
  let reversed = ""
  for (let i = str.length - 1; i >= 0; i--) {
    const element = str[i];
    console.log(element)
    
  }
}

reverseString([2,3,4,5,6])

// count vowels in string

// let vowels = ["a","e","i","o","u"]

// let vowelscount = []
 
// function checkvowels(str){
//     for (const element of str) {
//         if (vowels.includes(element)) {
//             vowelscount.push(element)
//         }
//     }
// }
// checkvowels("abcdef")
// console.log(vowelscount)
// console.log(`vowels length is ${vowelscount.length}`)

// sum of positives numbers in array

// let num = [2,3,4,5,6,7,8,9]
// let sum = 0

// for (const element of num) {
//     if (element % 2 === 0) {
//         sum += element
//     }
// }
// console.log(sum)

// filter even odd numbers

// let numbers = [2,3,4,5,6,7,8,9]
// let evens = []
// let odds = []

// for (const element of numbers) {
//     if (element % 2 === 0) {
//         evens.push(element)
//     }
//     else{
//         odds.push(element)
//     }
// }
// console.log(evens)
// console.log(odds)

// flatten array 

// let arr = [1, [2, 3], 4, [5, 6]];

// let flattened = []

// for (const element of arr) {
//     if(Array.isArray(element)){
//         for (const el of element) {
//             flattened.push(el)
//         }
//     }
//     else{
//         flattened.push(element)
//     }
// }

// console.log(flattened)


// remove duplicate elements from array 

// let array = [1,2,2,3,4,5,5,5,6,7,7,8,9,9]
// let uniquearray = []

// for (const element of array) {
//     if (!uniquearray.includes(element)) {
//         uniquearray.push(element)
//     }
// }
// console.log(uniquearray)

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if (!uniquearray.includes(element)) {
//         uniquearray.push(element)
//     }
    
// }

// console.log(uniquearray)


// finding longest number in sentence

// let sentence  = "my name is zainashfaq"
// let words = sentence.split(" ")

// let longestWord = ""

// for (const word of words) {
//     if (word.length > longestWord.length) {
//         longestWord = word
//     }    
// }
// console.log(longestWord)


// common elements in 2 arrays 

// let arr1 = [1,2,3,4,5]
// let arr2 = [3,4,5,6,7]

// let common = []

// for (const element of arr1) {
//     if (arr2.includes(element)) {
//          common.push(element)
        
//     }
    
// }

// console.log(common)


// flatten array level 1

let arr = [1, [2, 3], 4, [5, 6]];
let flat = []

for (const element of arr) {
   if (Array.isArray(element)) {
    for (const el of element) {
        flat.push(el)
    }
   }else{
    flat.push(element)
   }
}

// common from both arrays

let arr1 = [1,2,3,4,5,6]
let arr2 = [3,4,5,6,7,8]

let common = []
for (const element of arr1) {
    if (arr2.includes(element)) {
        common.push(element)
    }
}
console.log(common)

// find longest word in array


let sentence  = "my name is zainashfaq"
let words = sentence.split(" ")

let longestWord = ""

for (const word of words) {
    if (word.length > longestWord.length) {
        longestWord = word
    }
}
console.log(longestWord)



// unique array

let array = [1,2,2,3,4,5,5,5,6,7,7,8,9,9]
let uniqueArray = []

for (let i = 0; i < array.length; i++) {
    const element = array[i];
    if (!uniqueArray.includes(element)) {
        uniqueArray.push(element)
    }
    
}
console.log(uniqueArray)

// filter even and odd numbers

let numbers = [2,3,4,5,6,7,8,9]
let evens = []
let odds = []

for (const element of numbers) {
    if (element % 2 === 0) {
        evens.push(element)
    }
    else{
        odds.push(element)
    }
}
console.log(evens)
console.log(odds)


// sum of even numbers

let num = [2,3,4,5,6,7,8,9]
let sum = 0

for (const element of num) {
    if (element % 2 === 0) {
        sum += element
    }
}
console.log(sum)


// count vowels 

let vowels = ["a","e","i","o","u"]

let vowelscount = []

function chechVowels(str){
         for (const element of str) {
            if (vowels.includes(element)) {
                vowelscount.push(element)
            }
         }
}
chechVowels("zainashfaq")
console.log(vowelscount)
console.log(vowelscount.length)


// count element 


let array2 = [1,2,2,3,3,4,4,4,5,5,5,5,5,5]
let count = {}

for (const element of array2) {
    if (count[element]) {
        count[element] += 1 
    }
    else{
        count[element] = 1
    }
}

console.log(count)