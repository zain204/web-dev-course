let input = document.querySelector('.name')
let btn = document.querySelector('.savebtn')
let output = document.querySelector('.output')


btn.addEventListener('click',()=>{
    localStorage.setItem('username', input.value)
    output.textContent = `hello ${input.value}`
})

const savedtext = localStorage.getItem('username')
if (savedtext) {
    output.textContent = `Hello ${savedtext}`
}