let formElement = document.querySelector('form')
let nameinput = document.querySelector('#name')
let emailinput = document.querySelector('#email')
let message = document.querySelector('#message')
let themebtn = document.querySelector('.themebtn')
let navbar = document.querySelector('.navbar')



themebtn.addEventListener('click',()=>{
    document.body.classList.toggle('dark')
})

formElement.addEventListener('submit',(e)=>{
       e.preventDefault()
    if (nameinput.value === '') {
    alert('Name input must be filled')
    }
    else if(emailinput.value === ''){
    alert('Email input must be filled')
    }
    else if(message.value === ''){}

    alert('form submitted successfully')
    formElement.reset()
})
