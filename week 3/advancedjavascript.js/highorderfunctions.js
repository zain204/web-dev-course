let arr = [2,3,4,5,6,7,8]
let maparray = []

arr.map((item)=>{
   item = item ** 2
   maparray.push(item)
})

console.log(maparray)

const filterArray = arr.filter((item)=> item > 5)

console.log(filterArray)

const arr2 = ["sun", "moon", "star", "sky"]

let length =  arr2.filter((item)=> item.length < 4)
console.log(length)

const reducearray = arr.reduce((acc,curr)=>{
   return acc + curr
},0)
console.log(reducearray)


// reduce practice question

let nums = [5, 7, 2, 9, 1];

const largestnum = nums.reduce((acc,curr)=>{
      console.log(`acc: ${acc} curr: ${curr}`)
     return acc > curr ? acc : curr
},nums[0])

console.log(largestnum)
