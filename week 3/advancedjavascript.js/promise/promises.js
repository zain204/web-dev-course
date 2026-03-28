// promises have 3 states 
/* 
resolve 
reject
pending 

promise is complete is future
*/

// resolve works with .then is resolve then we convert the response into json for use 
// we can access value of resolve in its then function 

// .catch is usedd to catch and print error 


// const promise = new Promise((resolve,reject)=>{
//     let success = true
    
//     setTimeout(()=>{
//          if (success) {
//         resolve('success')
//     }
//     else{
//         reject('rejected')
//     }
//     },2000)
   
// })

// promise.then(()=>{
//     console.log('resolved')
// })
// console.log(promise)


// new Promise((res,rej)=>{
//     setTimeout(()=>{
//         console.log("async task 2")
//         res()
//     },2000)
// }).then(()=>{
//     console.log('data fetched')
// })

// let promiseThree = new Promise((reslove,reject)=>{
//         setTimeout(()=>{
//             console.log('fetching data')
//             reslove({username:'zain',userage:'22'})
//         })
// })

// promiseThree.then((data)=>{
//         console.log(data)
// })


// let promiseFour = new Promise((resolve,reject)=>{
    
//     setTimeout(()=>{
//         let error = true
//         if (error) {
//             resolve({username:'zain',userage:'22'})
//         }
//         else{
//             reject('Error');
            
//         }
//     })
// })

// promiseFour.then((data)=>{
//     console.log(data)
// }).then((username)=>{
//     console.log(username)
// }).catch((error)=>{
//     console.log(error)
// })


// practice question 

let  promise = new Promise((resolve,reject)=>{
    let num = 7
   setTimeout(()=>{
     if (num % 2 === 0) {
        resolve("Even number")
    }
    else{
        reject('odd number ')
    }
   },2000)
})
promise.then(()=>{
    console.log('even ')
})

promise.catch((err)=>{
    console.log(err)
})