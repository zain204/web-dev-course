// for of loop => it get values directly from arrays , Maps and strings instead of creating index 
              //  like in simple for loop

// let name = "zain"
// for (const element of name) {
//     console.log(element)
// }              

// Map object => special object in js which is used to store values in the form of keys=values pair
// Map only take unique values
const myMap = new Map()
myMap.set("name","zain")
myMap.set("age",21)
myMap.set("location","okara")

// console.log(myMap.get("name"))
// console.log(myMap.get("age"))
// console.log(`location is ${myMap.get("location" ) }`)

// for (const [key,value] of myMap) {
//     console.log(key + ": " + value)
// }


// for in loop => used for objects 

// const myObj = {
//     js:"javascript",
//     cpp :"cpp"

// }

// for (const key in myObj) {
//     console.log(myObj[key])
// }

// let arr = ["zain","ali"]

// for (const key in arr) {
//     console.log(arr[key])
// }


// for each loop => this loop just perform actio on existing array not return new array

let coding  = ["10","20","30"]

coding.forEach((item,index)=>{
    if (item >= 20) {
        console.log("item is true")
    }
})


// filter loop

// let nums = [1,2,3,4,5,6,7,8,9]

// let myNums = nums.filter((num)=>(
//     num > 5
// ))
// console.log(myNums)


// map loop 

let numbers = [1,2,3,4,5]

let newNumbers =  numbers.map((num)=>{
    return num *5
})
console.log(newNumbers)


// reduce method

let arr = [2,3,4,5,6]

let reduceArr = arr.reduce((acc,curr)=>{
    return acc + curr
},5)
console.log(reduceArr)