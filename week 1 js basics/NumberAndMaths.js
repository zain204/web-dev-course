const score = 400
const balance = new Number(100)
console.log(balance)

let num  = 22.48887

let number = 1000000

// toFixed() method which fixed the number after decimal 
console.log(num.toFixed(2)) /* allow oonly two numbers after decimal  */

// toprecision() it fixed the number from start not after decimal
console.log(num.toPrecision(4))

// toLocateString() formatting the numbers in different formats
console.log(number.toLocaleString('en-PK'))

// ***************** Maths ******************** 

console.log(Math)
console.log(Math.abs(-4)) /* absolute value */
console.log(Math.round(4.7)) /* roundoff values  */
console.log(Math.ceil(4.2)) /* take greater val no matters that val after decimal is small or greater */
console.log(Math.floor(4.2)) /* take lower value if val after after decimal is greater than 5 */
console.log(Math.max(2,4,6,8,6)) /* to find maximum value in array  */
console.log(Math.min(4,7,8,9,2,1,5)) /* to find minimum value in array */

// math.random => value is always between 0 and 1

console.log(Math.floor(Math.random()*10))

const min = 10 
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)+ min))

console.log(2 * "7")


