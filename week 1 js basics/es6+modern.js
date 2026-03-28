// destructuring (arrays and objects)

let arr = [10,20,30]

let [a,...rest] = arr
console.log(a)
console.log(rest)
// console.log(c)

// const obj = {
//     name:"zain",
//     age:"ali",
//     address:{
//         city:"okara"
//     }
// }


// const {name,age,address:{city}} = obj
// console.log(name)
// console.log(age)
// console.log(city)

let colors = ["red", "green", "blue", "yellow"];
const [red,green,...re] = colors
console.log(red)
console.log(green)
console.log(re)


let numbers = [10, 20, 30, 40, 50];

const [,first,second] = numbers
console.log(first)
console.log(second)


let fruits = ["apple", "banana", "mango", "grape"];

const [firstfruit,...otherfruits] = fruits
console.log(firstfruit)
console.log(otherfruits)

let num1 = 10
let num2 = 20

 let swap =  [ num1,num2] = [num2,num1]
 console.log(swap)


 /* ******************   object destructuring    ******************* */

//  let person = { name: "Zain", age: 20, city: "Shahodi Garhi" };

//  const {name,age,city} = person
//  console.log(name)
//  console.log(age)
//  console.log(city)

 let user = { name: "Hira" };

 const {name,age=18} = user
 console.log(name)
//  console.log(age)


 let data = { scores: [10, 20, 30], teacher: "Mr. Zubair" };
 const {scores:[aa,b,c],teacher} = data
 console.log(aa)
 console.log(b)
 console.log(c)
 console.log(teacher)

//  rest operator is used for remaining values and 
// spread operator is used for spreading all values 

let names = ["zain","ali","ahmad"]
function namess(name1,name2,name3){
      console.log(name1,name2,name3)
}
namess(...names)

// default parameters => giving default values in parameters so the answer will not null

function userage(ageed = "21"){
   console.log(ageed)
}
userage()








