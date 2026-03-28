const cards = document.querySelectorAll('.card')

function animateCard(){
    cards.forEach((card)=>{
        const top = card.getBoundingClientRect().top
        const height = window.innerHeight

        if (top < height - 100) {
            card.classList.add('show')
        }
    })
}

window.addEventListener('scroll',animateCard)

animateCard()