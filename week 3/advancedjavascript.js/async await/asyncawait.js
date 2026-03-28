async function getdata() {
 try {
    let response = await fetch('https://dummyjson.com/recipes')
    let data = await response.json();
    console.log(data)
 } catch (error) {
    console.log(error)
 }
}

getdata()

/*
try-catch => used in async await and sync for catching error 
.catch() => is method used in promises for catching erors 
*/