// some() method is some elements match condition then it returns true 

let numbers = [4,6,8,9,2,1,3,4,5,6,7]

let result = numbers.some((item)=> item>5)
console.log(result)

// every() it checks all elements if all elements match condition returns true 

let res = numbers.every((item)=>item<30)
console.log(res)

// find() return first element that satisfies condition

let find =  numbers.find((item)=>item%2===1)
console.log(find)

// includes() check if array contain a specific value

let include = numbers.includes(4)
console.log(include)

// reverse() to reverse array

let reverse = numbers.reverse()
console.log(reverse)

// join() convert array into a string 

let join = numbers.join(" ")
console.log(join)

// split() convert string into array

let str = "hello world i am zain"
let splits = str.split(" ")
console.log(splits[1])


// sort() method 
splits.sort()
console.log(splits)


numbers.sort((a,b)=>b-a)
console.log(numbers)