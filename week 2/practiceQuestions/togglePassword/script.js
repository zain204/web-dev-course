let input = document.querySelector('.input')
let btn = document.querySelector('.btn')


btn.addEventListener('click',()=>{
if (input.value === '' ) {
    btn.innerText = 'Enter Text To Toggle' 
}
else if(input.type ==='text'){
    input.type = 'password'
    btn.innerText = 'Hidden Form' 
}
else if(input.type === 'password'){
    input.type = 'text'
    btn.innerText = 'Text Form'
}
})


 