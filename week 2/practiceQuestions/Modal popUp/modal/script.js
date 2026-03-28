let modal = document.querySelector('.modal')
let openbtn = document.querySelector('.openbtn')
let closebtn = document.querySelector('.closebtn')

openbtn.addEventListener('click',()=>{
    modal.style.display = 'flex'
})

closebtn.addEventListener('click',()=>{
    modal.style.display = 'none'
})

window.addEventListener('click',(e)=>{
    if (e.target === modal) {
        modal.style.display = 'none'
    }
})