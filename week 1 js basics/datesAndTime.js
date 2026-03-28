let myDate = new Date()
// console.log(myDate)
// console.log(myDate.getDate())
// console.log(myDate.getDay())
console.log(myDate.getMonth()+1)
// console.log(myDate.getHours())
// console.log(myDate.getMinutes())

// let d = new Date()

// console.log(d.setFullYear(2030))

let createDate = new Date("02-10-2026")
console.log(createDate.toLocaleString("default" , {
    weekday : "short"
}))

// let muTimeStamp = Date.now()
// console.log(createDate.getTime())
