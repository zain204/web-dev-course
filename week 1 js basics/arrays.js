const myArr = [0,1,2,3,4,5]
console.log(myArr)

// another method to declare array
// const arr2 = new Array(2,3,4,5,7,86)
// console.log(arr2)

// methods of array

// push method => for add value at end of array

// myArr.push(4)
// console.log(myArr)


// pop => for removing valaue from end of array

// myArr.pop()
// console.log(myArr)

// unshift method => to add value at start of array

// myArr.unshift(22)
// console.log(myArr)

// shift method => to delete value from start of array

// myArr.shift()
// console.log(myArr)

// include() method => check is value present in array or not 


// console.log(myArr.includes(4))

// indexOf() index of value

// console.log(myArr.indexOf(5)) 

//  join() convert array into string 

// console.log(myArr.join())

// slice() => take slice of value from array and last value is not include

// console.log(myArr.slice(0,4))

// splice() => it prints the number of elements that deleted from array

let spliceMethod = myArr.splice(0,2,"zain")
console.log(spliceMethod)
console.log(myArr)

// concat() => to join two arrays

let arr1 = ["zain" , "ahmad"]
let arr2 = ["ali"]
let arr3 = arr1.concat(arr2)
// console.log(arr3)

let spreadOperator = [...arr1,...arr2] /* spread value of array individually */
console.log(spreadOperator) 


// flat() method => id multiple arrays are nested then we use flat to convert them into single array

let array = [1,2,[2,3,4,[6,7,8,[4,5,6]]]]
console.log(array.flat(Infinity))


// Array.form() => convert string into array

console.log(Array.from("zain"))