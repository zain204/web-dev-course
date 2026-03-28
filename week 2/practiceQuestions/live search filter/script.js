const searchInput = document.querySelector('.search')
const listItems = document.querySelectorAll('.list li')

searchInput.addEventListener('input',()=>{
    const filter = searchInput.value.toLowerCase()

    listItems.forEach((item)=>{
        const text = item.textContent.toLowerCase()
        if (text.includes(filter)) {
            item.style.display = ''
        }
        else{
            item.style.display = 'none'
        }
})

})



