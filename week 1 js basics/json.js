/* json.parse => convert json string into js objects  */

let obj = '{"name":"Zain","age":20,"city":"Shahodi Garhi"}';

let jsonparse = JSON.parse(obj)
console.log(jsonparse)

// json.stringify => convert json object into js strings
 
let jsobject = { name: 'Zain', age: 20, city: 'okara' }

let jsonstring = JSON.stringify(jsobject)
console.log(typeof jsonstring)
