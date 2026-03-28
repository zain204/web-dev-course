let searchInput = document.querySelector('.search')
let listitems = document.querySelectorAll('.list li')


searchInput.addEventListener('input',()=>{
    const filter = searchInput.value.toLowerCase()

    listitems.forEach((item)=>{
        const text = item.textContent.toLowerCase()
        if (text.includes(filter)) {
            item.style.display = ''
        }
        else{
            item.style.display = 'none'
        }
    })

})
