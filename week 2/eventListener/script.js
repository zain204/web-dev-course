let btn = document.querySelector('.btn')
let p = document.querySelector('p')

btn.addEventListener('dblclick',(e)=>{
    p.innerText = 'clicked'
    e.target.innerText
    btn.innerHTML = 'clicked'
    alert("button clicked")
})