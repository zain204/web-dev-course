let num = [2,4,6,8]

let odd = num.some((item)=>item%2 === 1)
console.log(odd)

let nums = [10,20,30,40]

let num1 = nums.some((item)=>item>25)
console.log(num1)

let fruits = ["apple","banana","mango"]

let fruit = fruits.some((item)=>item[0]=="b")
console.log(fruit)
