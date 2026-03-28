// for loop with break and continue statement 

// for(let i=1;i<=250;i++){
//    let num = 2
//    num = num * i
//    console.log(num)
// }

// for (let i = 0; i < 31; i++) {
//     if (i % 5 === 0) {
//         console.log(i)
//     }
    
// }

// let str = "abcd"

// for (let i = str.length -1; i >= 0; i--) {
//     console.log(str[i])
    
// }

// for (let i = 1; i < 5; i++) {
//     for (let j = 1; j <= 10; j++) {
//         console.log(i + "*" + j + "=" + i*j)
        
//     }
    
// }

// break keyword is used to break the loop

// for (let i = 0; i < 15; i++) {
//     console.log(i)
//     if (i === 5) {
//         console.log("5 detected")
//         break
//     }
    
// }


// while loop

// let num = 2
// while (num <= 20) {
//     console.log(num)
//     num += 2
// }

let myArray = ["zain","ali","ahmad"]

let arr = 0

while (arr < myArray.length) {
    console.log(myArray[arr])
    arr++
}

// do-while loop

let score = 1

do {
    console.log(`score is ${score}`)
     score++
} while (score<=10);