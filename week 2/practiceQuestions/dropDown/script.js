let btn = document.getElementById('btn')
let menu = document.getElementById('menu')
let items = document.querySelectorAll('#menu li')

let index = -1;

btn.addEventListener('click',()=>{
    if (menu.style.display === 'block') {
        menu.style.display = 'none'
    }
    else{
        menu.style.display = 'block'
    }
})


document.onkeydown = function (e){
    if (menu.style.display !== 'block') {
        return
    }

    if (e.key == 'ArrowDown') {
        index++
        if (index > items.length -1 ) {
            index = 0;
        }
        update()
    }
    if (e.key == 'ArrowUp') {
        index--;
        if (index<0) {
            index = items.length -1
        }
        update()
    }
    if (e.key == "Enter") {
        if (index >= 0) {
            alert(items[index].innerText)
        }
    }

}

function update(){
    items.forEach((item)=>{
        item.classList.remove('active')
    });
    items[index].classList.add('active')
}