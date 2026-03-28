const { stdin, stdout } = require("process")
const readline = require("readline")
let rl = readline.createInterface({
    input: stdin,
    output: stdout
})

let contacts = []

function menu(){
    console.log("Enter 1 to Add contact")
    console.log("Enter 2 to Delete contact")
    console.log("Enter 3 to Update contact")
    console.log("Enter 4 to show contact")

    rl.question("Enter Number to handle contacts: ",handleContacts)
}

function handleContacts(choice){
     if (choice === "1") {
        rl.question("Add Name: ",(text)=>{
            rl.question("Enter Number: ",(number)=>{
                contacts.push({
                    name: text,
                    Number: number
                })
                menu()
            })
        })
    }

     else if (choice === "2") {
        rl.question("Enter index to Delete Contact: ",(index)=>{
            contacts = contacts.filter((todo,i)=>{
               return i != index
            } ) 
            menu()
        })
     }

    else if (choice === "3") {
        rl.question("Enter number to update contact: ",(index)=>{
            rl.question("Enter New Name: ",(Newname)=>{
                 rl.question("Enter New Number: ",(NewNumber)=>{
                contacts[index].name = Newname   
                contacts[index].number = NewNumber 
                console.log("Contacts Updated")
                 menu()
                 })
            })  
        })
     }
     
    else if (choice === "4") {
        if (contacts.length === 0) {
            console.log("Contact list is empty")
        }
        else{
            contacts.map((contact,index)=>{
                console.log(`${index}. - Name: ${contact.name} - Contact: ${contact.Number}`)
            })
        }
        menu()
     }
     else{
        rl.close()
     }
}

menu()