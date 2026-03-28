// let arr = ["apple","orange","cherry"]

// for (const element of arr) {
//     console.log(element)
// }



// let numbers = [5,12,8,20,7]

// for (const element of numbers) {
//     if (element > 10) {
//         console.log(element)
//     }
// }



let colors = ["red","green","blue"]

colors.forEach((item,index)=>{
    console.log(`${index} : ${item}`)
})



let nums = [2,4,6,8]

let reduceNums = nums.reduce((acc,curr)=>{
    return acc + curr
},0)

console.log(reduceNums)

let sum = 0

for (const element of nums) {
    sum = sum + element
    
}
console.log(sum)




const arr2 = ["a","b","c"]

for (let i = arr2.length - 1 ; i >= 0; i--) {
    const element = arr2[i];
    console.log(element)
}

// objects practice

const person = {name: "Zain", age: 20, country: "Pakistan"};
for (const key in person) {
    console.log(`${key} : ${person[key]}`)
    
    
}



// sum scores in object

// const scores = {math: 50, english: 40, science: 60};
// let total = 0

// for (const key in scores) {
//     total = total + scores[key]
//     console.log(total) 
// }

// key to check 

// const obj = {
//     x : "1",
//     y : "2"
// }

// function keyCheck(keycheck,object){
//      if (keycheck in object) { /* in operator is used to check key exsist in object  */
//         console.log("true")
//      }
//      else{
//         console.log("false")
//      }
// }
// keyCheck("x",obj)



//  multiply values by 2

// const obj1 = {
//     a:2,
//     b:4,
//     c:6
// }

// for (const key in obj1) {
//    obj1[key] = obj1[key] * 2;
// }
// console.log(obj1)


// multiplication table

// for (let i = 1; i <= 5; i++) {
//    for (let j = 1; j <= 10; j++) {
//     console.log(`${i} * ${j} = ${i*j}`)
    
//    }
    
// }



// pair values of 2 arrays

let arr1 = [1,2]
let arr3 = ["a","b"]

for (const i of arr1) {
    for (const j of arr3) {
        console.log(`${i}-${j}`)
    }
}

let arr = [1,2,2,3,3,4,4,4,5,5,5,5,5,5]
let count = {}

// for (const el of arr) {
//     if (count[el]) {
//         count[el] = count[el] + 1
//     }
//     else{
//         count[el] = 1
//     }
// }
// console.log(count)

for (const el of arr) {
    if(count[el]){
        count[el] = count[el] + 1
    }
    else{
        count[el] = 1
    }
}
console.log(count)

// create object from array

let arrr = ["a","b","c"]

let object = {}

for (const el of arrr) {
    object[el] = 0
}

console.log(object)


let numbers = [5, 12, 8, 20, 7];

numbers.forEach((item)=>{
    if (item > 10) {
        console.log(item)
    }
})





let vowels = ["a","e","i","o","u"]

let vowelcount= []
function checkvowels(str){
    for (const element of str){
    if (vowels.includes(element)) {
        vowelcount.push(element)
    }
}
}
checkvowels("bdjhchaeiouueueueu")
console.log(vowelcount)
console.log(`vowels count is ${vowelcount.length}`)

// factorial 



// function factorial(n){
//    let result = 1;
//    for (let i = 1; i <= n; i++) {
//     result = result * i ;
//    }
//    return result
// }

// console.log(factorial(5))


function factorial(n){
    let result = 1
    for (let i = 1; i <= n; i++) {
        result = result * i
        
    }
    return result

}
console.log(factorial(13))