const { stdin, stdout } = require("process")
const readline  = require("readline")
const rl = readline.createInterface({
    input: stdin,
    output: stdout
})

let todos = []

function menu(){
    console.log("Enter 1 to add task")
    console.log("Enter 2 to delete task")
    console.log("Enter 3 to update task")
    console.log("Enter 4 to complete task")
    console.log("Enter 5 to show task")
    console.log("Enter 6 to exit task")

    rl.question("Enter Number to perform task: ",handleTask)
}

function handleTask(choice){
    if (choice === "1") {
        rl.question("Add task: ",(Task)=>{
          todos.push({
            text: Task,
            completed: false
          })
          console.log("Task Added")
          menu()
        })
    }

    else if (choice === "2") {
        rl.question("Enter index to delete task: ",(index)=>{
            todos = todos.filter((todo,i)=> i != index )
            console.log("task deleted")
            menu()
        })
    }

    else if (choice === "3") {
        rl.question("Enter index to upate its value: ",(index)=>{
            rl.question("Enter new task",(newTask)=>{
                todos[index].Task = newTask
                console.log("---Task updated---")
                menu()
            })
        })
        
    }

    else if (choice === "4") {
        rl.question("Enter index to complete task: ",(index)=>{
            todos[index].completed = true
            console.log("---Task completed---")
            menu()
        })
    }

    else if (choice === "5") {
        if (todos.length === 0) {
            console.log("List is empty")
        }
        else{
            todos.map((todo,index)=>{
                console.log(`${index}. Todo text: ${todo.text}, Completed: ${todo.completed}`)
                
            })
            menu()
        }
    }

    else{
        rl.close()
    }
}

menu()