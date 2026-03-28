const ad=(num1,num2)=> (num1 + num2)

console.log(ad(3,6))


// functions practice 

console.log(add(7,8))  /* so this is hoisted function  */
function add(a,b){
    return a+b;
}

let addition = (a,b) =>{ /* must use return */
   return a+b
}

let sub = (a,b) => a-b ;  /* implicit function because it is short and we cannot write return with this */

console.log(sub(2,3))

