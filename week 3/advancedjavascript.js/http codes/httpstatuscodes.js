async function getuser() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/50`)

    console.log(`HTTP status ${response.status}`)

    if (response.status === 200) {
        const data = response.json()
        console.log('user found',data)
    }
    else if(response.status === 404){
         console.warn('user not found')
    }
    else{
        console.log('some thing went wrong',response.status)
    }
  }
  catch (error) {
    console.log('Network error',error)
  }    
}

getuser()