// function name(name,callback){
//       console.log(`hello ${name}`)
//       callback();   
// }

// function goodbye(){
//     console.log('good bye')
// }

// name('zain',goodbye)

// function hello(){
//     console.log('hello')
// }

// function sum(a,b){
//     console.log(a+b)
// }

// function calculator(a,b,sumCallback){
//           return sumCallback(a,b)
// }

// calculator(2,3,sum)

// // setTimeout(hello,2000)


// // callback hell

// function getdata(dataId,getnextdata){
//       setTimeout(()=>{
//         console.log(`data: ${dataId}`)
//         if (getnextdata) {
//             getnextdata()
//         }
//       },2000)
// }
// console.log('getting data 1...')
// getdata(1,()=>{
//     console.log('getting data 2...')
//     getdata(2,()=>{
//         console.log('getting data 3...')
//         getdata(3,()=>{

//         })
//     })
// })

// practice 


function greetings(name , welcome){
       console.log('Hello',name)
       welcome()
}

function welcome(){
    console.log('welcome')
}

greetings('zain',welcome)


function calculator(a,b,operation){
    operation(a,b)
}
function add(a,b){
    console.log(a+b)
}
function multiply(a,b){
    console.log(a*b)
}
function divide(a,b){
    console.log(a/b)
}
function subtract(a,b){
    console.log(a-b)
}
calculator(2,4,multiply)



// call back is like using funtion as parameter in another value 
// it is like agument to another function 

// callback hell => is problem in which multiple functions are combine in nested form 
