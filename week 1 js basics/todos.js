const { stdin, stdout } = require("process")
const readline = require("readline")
const rl = readline.createInterface({
    input : stdin,
    output : stdout
})

let todos = []

function showTask(){
    if (todos.length === 0) {
        console.log("todo list empty")
    }
    else{
        todos.map((todo,index)=>{
            console.log(`${index}, Text: ${todo.task}, complete: ${todo.completed}  `)
        })
    }
}

function menu(){
    console.log("enter 1 to add task")
    console.log("enter 2 to delete task")
    console.log("enter 3 to update task")
    console.log("enter 4 to complete task")
    console.log("enter 5 to show task")
    console.log("enter 6 to exit ")

    rl.question("Enter number to perform task: ",handleInput)
}

function handleInput(choice){
    if (choice === "1") {
        rl.question("Add Task: ",(text)=>{
            todos.push({
                task: text,
                completed : false
            })
            console.log("---Task Added---")
            menu()
        })
    }

    else if (choice === "2") {
        rl.question("enter index for delete task: ",(index)=>{
           todos = todos.filter((todo,i)=>{i != index})
            console.log("---Task Deleted---")
            menu()
        })
    }

    else if (choice === "3") {
        rl.question("Enter index to update task: ",(index)=>{
            rl.question("Enter new Text: ",(newText)=>{
                todos[index].text = newText
                console.log("---Task Update---")
                menu()
            })
        })
    }

    else if (choice === "4") {
        rl.question("Enter index to complete task: ",(index)=>{
            todos[index].completed = true
            console.log("---task completed---")
            menu()
        })
    }

    else if (choice === "5") {
        showTask()
        menu()
    }

    else{
        rl.close()
    }

}

menu()

