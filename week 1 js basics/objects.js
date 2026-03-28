const mySym = Symbol("key1")

const user = {
    [mySym]:"myKey1", /* we write mySym in [] for accessing this as symbol */
    name:"zain",
    age:"21",
    "FullName":"zainashfaq",
    location:"okara",
    email:"zain@gmaial.com",
    greetitng: function(){
        console.log(`hello js user ${this.name}`)
    }
}


// console.log(user.name)
// console.log(user["name"])
// console.log(typeof user[mySym])

user.email = "zainashfaq@gmail.com"
// console.log(user.email)

Object.freeze(user) /* after this value will not updated in object */

user.name = "ali"
// console.log(user)

console.log(user.greetitng())

let obj1 = {name:"zain" , age : "20"}
let obj2 = {location:"okara" , email : "zain@gmail.com"}

let obj3 = Object.assign({},obj1,obj2) /* here all the values are added in 1st object which is empty object */
console.log(obj3)

let obj4 = {...obj1,...obj2} /* spread operator  */
console.log(obj4)

console.log(Object.keys(user)) /* give all keys of user object */


const course = {
    coursename:"javascript",
    courseInstructor : "hitesh"
}

const {courseInstructor} = course /* this is destructure method in which we create the variable 
                                     with same name and it use the value that we assign it in object */


// ****************** practice *******************

let obj =  /* new Object() */ {
    country:"pakistan"
}
obj.name = "zain"
obj.age = 21
console.log(obj)

obj.name = "ali"

console.log(obj)



// Nested objects 

let object = {
    name:"zain",
    age:22,
    marks:{
       web:"90",
       app:"80"
    }
}

console.log(Object.values(object.marks))




// ****** object Access *******

// we can access object value by dot notation and square brackets
//  e.g user.name , user["name"]

// ******* object update *********

// we can update object value 
// e.g if user = { age : 21 } we can set it to user.age = 20 
