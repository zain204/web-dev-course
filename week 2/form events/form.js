let para = document.querySelector('p')


// let input = document.querySelector("#input").addEventListener('input',(e)=>{
//          console.log(e.target.value)
//          para.innerText = e.target.value
//            console.log("input event fiered")
//     })

// let inputt = document.querySelector("#input").addEventListener('change',(e)=>{
//          console.log(e.target.value)
//          para.innerText = e.target.value
//            console.log("input event fiered")
//     })    

// let inputt = document.querySelector("#input").addEventListener('focus',(e)=>{
//          console.log(e.target.value)
//          para.innerText = e.target.value
//            console.log("input event fiered")
//     }) 

let inputt = document.querySelector("#input").addEventListener('blur',(e)=>{
         console.log(e.target.value)
         para.innerText = e.target.value
           console.log("input event fiered")
    }) 
