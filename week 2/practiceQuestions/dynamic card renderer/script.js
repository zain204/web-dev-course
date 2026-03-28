const addbtn = document.querySelector('.addbtn')
const cardinput = document.querySelector('.cardinput')
const cardContainer = document.querySelector('.card-container')


addbtn.addEventListener('click',()=>{
    const value = cardinput.value.trim()
    if (value === '') {
        return
    }

    const card = document.createElement('div')
    card.className = 'card'

    const cardText = document.createElement('span')
    cardText.textContent = value
    cardText.className = 'cardtext'

    const removebtn = document.createElement('button')
    removebtn.textContent = 'remove'
    removebtn.className = 'remove-btn'
    removebtn.addEventListener('click',()=>{
        card.remove()
    })
    card.appendChild(cardText)
    card.appendChild(removebtn)

    cardContainer.appendChild(card)

    cardinput.value = ''
})

