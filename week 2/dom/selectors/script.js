let title = document.getElementById('title')
title.style.backgroundColor = "red"
title.innerText = "my name is zain"

let ul = document.querySelector('ul')

let list = ul.querySelectorAll("li")

list[0].style.color = 'blue'
list.forEach((l)=>{
    l.style.backgroundColor = 'green'
})