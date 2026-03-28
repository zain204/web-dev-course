let cont = document.querySelector('.container')
console.log(cont)
console.log(cont.childNodes)
console.log(cont.childNodes[1].ATTRIBUTE_NODE)
cont.firstElementChild.style.backgroundColor = 'pink';
console.log(cont.firstElementChild.nextElementSibling)
cont.style.width = "32vw"
cont.style.backgroundColor = "green"

cont.setAttribute('style' , 'margin-top:20px')
