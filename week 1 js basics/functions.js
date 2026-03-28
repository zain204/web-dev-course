function add(num1 , num2){
  return num1 + num2

}

const result =  add(12,12)
console.log(result)

function loginUser(username = "ali"){
    if (username === undefined) {
        console.log("please enter username")
        return /* if the condition is true the function stop here due to return keyword */
    }
    return `${username} is just loggedIn`
}

console.log(loginUser())

// function with objects and arrays 

const user = {
    username:"zain",
    age:"21"
}

function userDetail(anyObject){
     console.log(`user name is ${anyObject.username} and user age is ${anyObject.age}`)
}

userDetail(user)

const arr = [2,3,4,5,6]

function arrayindex(anyarray){
    return anyarray[2] 
}
console.log(arrayindex(arr))

// function chaining => output of first function become input of secon function

let greet = (name)=> `hello ${name}`
let upper = (item)=> item.toUpperCase()
console.log(upper(greet("zain")))



/* 
// parameters => variable pass in parenthesis and assign value when function call
// argument => value assign at time of declaration
// return => return the value when function is called and if not return then result is undefined

*/