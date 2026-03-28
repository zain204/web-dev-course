(function name(username){
    console.log(username)
})("zain");

(()=>{
    console.log("hello zain")
})()

// for invoke function immediately
// variable inside iife dont effect global vairiable 
// we cannot use iife outside its scope