let addbtn = document.querySelector('.addbtn')
let cardinput = document.querySelector('.cardinput')
let cardcontainer = document.querySelector('.card-container')

addbtn.addEventListener('click',()=>{
    const value = cardinput.value.trim()
    if (value === '') {
        return
    }

    const card = document.createElement('div')
    card.className = 'card'

    const cardtext = document.createElement('span')
    cardtext.textContent = value

    const removebtn = document.createElement('button')
    removebtn.textContent = 'remove'
    removebtn.className = 'remove-btn'

    removebtn.addEventListener('click',()=>{
        card.remove()

    })

    card.appendChild(cardtext)
    card.appendChild(removebtn)

    cardcontainer.appendChild(card)

    cardinput.value = ''

})