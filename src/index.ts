import { log } from "console"
import * as fs from "fs" 
interface Task{
    id: number,
    title: string,
    completed: boolean
}

let tasks:Task[] = []

if(fs.existsSync("data.json")){
    const data = fs.readFileSync("data.json","utf-8")
    tasks = JSON.parse(data).map((t:any) => ({
        id: Number(t.id),
        title: t.title,
        completed: t.completed
    }))
}

function saveTasks(): void{
    fs.writeFileSync("data.json",JSON.stringify(tasks, null, 2))
}

function addTasks(this_title: string): void{
    const newTask:Task = {
        id : tasks.length > 0?tasks[tasks.length-1].id + 1 : 1,
        title : this_title,
        completed : false
    }
    tasks.push(newTask)
    saveTasks()
    console.log("✅ Task Added")
}
function listTask(): void{
    if(tasks.length == 0){
        console.log("No Task Found")
        return
    }
    tasks.forEach(task =>{
        console.log(
            `${task.id}. ${task.title} - ${task.completed?"✅":"❌"}`
        )
    })
}
function completeTask(this_id:number): void{
    const status = tasks.find(t => t.id === this_id)
    if(!status){
        console.log("❗Task not Found")
        return
    }
    status.completed = true
    saveTasks()
    console.log("🎉 Task marked as complete!")
}

function deleteTask(this_id:number): void{
    const index = tasks.findIndex(t => t.id === this_id)
        if(index == -1){
        console.log("❗Task not Found")
        return
    }
    tasks.splice(index,1);
    saveTasks();
    console.log("🗑️ Task deleted!")
}

const command = process.argv[2]

switch(command){
    case "add":
        const adding_title = process.argv[3]
        if(!adding_title){
            console.log("❗Please provide a valid title")
            break
        }
        addTasks(adding_title)
        break
    case "complete":
        const completed_id = Number(process.argv[3])
        if(!process.argv[3] || isNaN(completed_id)){
            console.log("❗Please provide a valid id")
            break
        }
        completeTask(completed_id)
        break
    case "list":
        listTask()
        break
    case "delete":
        const delete_id = (Number(process.argv[3]))
        if(!process.argv[3] || isNaN(delete_id)){
            console.log("❗Please provide a valid id")
            break
        }
        deleteTask(delete_id)
        break
    default:
        console.log("Availabe commands:")    
        console.log("add <title>")       
        console.log("list")       
        console.log("complete <id>")       
        console.log("delete <id>")       
}