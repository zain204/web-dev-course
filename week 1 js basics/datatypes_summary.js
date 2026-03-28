// primitive datatypes - 7 types
/* 
string
number
boolean
null
undefined
symbol ( for unique values )
bigInt (for large inteher numbers)
*/

// Non-primitive dataTypes (Reference dataTypes)
/*
array
objects
functions
*/

let id = Symbol("123")
let anotherId = Symbol("123")

console.log(id === anotherId); /* give false value because both are unique values */

let number  = 37976828779797623376827797972469768n

console.log(typeof number);


// arrays
const arr = ["zain" , "ali" , "ahmad"]

let student =  {
    name:"zain",
    age:"21",
}

const myfunc = function myfunction(){
    console.log("hello world");
}

myfunc()

