// if statement
if (2 === "2" ) {
    console.log("executed")
}
else{
    console.log("not executed")
}

let age = 18

if (age < 18) {
    console.log("child")
}
else if(age >= 18){
    console.log("adult");
}
else{
    console.log("please enter correct age");
}

// logical operator && , || , ?? , ?

// and && => every condition must be true

let userLoggedIn =""
let debitCard = true

if (userLoggedIn && debitCard) {
    console.log("logged in")
}
else{
    console.log("please enter valid information");
}

//  || if one condition is true it works

if (userLoggedIn || !debitCard) {
    console.log("login successfully")
}

// ?? => nullish coalescing operator

let username = "ali"

let user = username ?? "zain"

console.log(user)

// ternary operator

let amount = 20;

let result = amount >= 18 ? "amount true" : "amount false"
console.log(result)

// ?. => check operator if value exsist code runs and if not then it give undefined instead of error

const element = [] ;
console.log(element?.name)

//  switch statement

let month = 4

switch (month) {
    case 1:
        console.log("january")
        break;
    case 2:
        console.log("february")
        break;
    case 3:
        console.log("march")
        break;
    case 4:
        console.log("april")
        break;

    default:
        console.log("value not matched")
        break;
}

// true and false values

// false values
/* 
false
0
null
undefined
NaN
""
*/

// true values
/* 
"0"
'false'
" "
function(){}
{}
[]
*/ 

const emptyObj = {
    name:"zain"
}

if (Object.keys(emptyObj).length === 0) {
    console.log("object is empty")
}
else{
    console.log("object contain keys");
    
}