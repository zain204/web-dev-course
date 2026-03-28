const readline = require("readline")
const rl =  readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let todos = []

function showTask(){
    console.log("todos")
    if (todos.length === 0) {
        console.log("empty todo list")
        return
    } 
    else{
        todos.forEach((todo,index)=>{
            console.log(`${index}. Text: ${todo.text} complete: ${todo.completed ? "complete" : " not completed"}  `)
        })
    }
    
}

function menu(){
    console.log(`choose an option`)
    console.log(`Type 1 to add task`)
    console.log(`Type 2 to Delete task`)
    console.log(`Type 3 to Update task`)
    console.log(`Type 4 to Complete task`)
    console.log(`Type 5 to Show task`)
    console.log(`Type 6 to exit`)

    rl.question("Enter task you want to perform: ",handleInput)

}

function handleInput(choice){
    if (choice === "1") {
        rl.question("Enter Task: ",(task)=>{
            todos.push({
                text:task,
                completed:false})
                console.log("task added")
                menu()
        })
    }

    else if (choice === "2") {
        rl.question("Delete Task: ",(index)=>{
            todos = todos.filter((todo,i)=> {i != index} )
            console.log("Task Deleted");
            menu()
        })
    }

    else if (choice === "3") {
        rl.question("Update Task: ",(index)=>{
            rl.question("Enter new text",(newText)=>{
              todos[index].text = newText;
            console.log("Task Updated")
            menu()
            }) 
        })
    }

    else if (choice === "4") {
        rl.question("Enter index To complete: ",(index)=>{
            todos[index].completed = true;
            console.log("task completed")
            menu()
        })
    }

    else if (choice === "5") {
        showTask()
        menu()
    }
    
    else if (choice === "6") {
        rl.close()
        
    }
   

}
menu()

// function addTask(text){
//       todos.push({
//         text: text,
//         completed : false
//       });
//       console.log("task added")
// }

// function deleteTask(index){
//     todos = todos.filter((todo,i)=> i !== index)
//     console.log(`Task at ${index} Deleted`)
// }

// function updateTask(index,newTask){
//        todos[index].text = newTask
//        console.log("task updated")
// }

// function completedTask(index){
//     todos[index].completed = true;
//     console.log("task completed")
// }

// addTask("i am zain")
// addTask("i am from okara")
// completedTask(0)
// deleteTask(0)
// showTask()
