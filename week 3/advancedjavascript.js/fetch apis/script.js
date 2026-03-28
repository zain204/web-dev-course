// let url = 'https://dummyjson.com/recipes'

// let promise = fetch(url)
// console.log(promise)

// let heading = document.createElement('h1')
// heading.className = 'name'
// document.body.appendChild(heading)


// async function getdata(){
//     try {
//         let response = await fetch('https://dummyjson.com/recipes')
//         let data = await response.json()
//         console.log(data.recipes[0].ingredients)
//         heading.innerText = data.recipes[0].name

//     } catch (error) {
//         console.log(error)
//     }
// }

// getdata()



// document.body.appendChild('div')


// post method 

let options  = {
   method : 'POST',
   headers: { "Content-type" : 'application/json' },
   body : JSON.stringify({
    name: 'zain',
    id : '1'
   })
}

async function sendData() {
    try {
    let response = await fetch('https://jsonplaceholder.typicode.com/posts',options)
    const data = await response.json()
    console.log(data)
    } catch (error) {
        
    }
}

sendData()

const user = {name:"Zain", age:20}
const jsonuser = JSON.stringify(user)
console.log(jsonuser)









// .json method is used to convert data from JSON to js object 