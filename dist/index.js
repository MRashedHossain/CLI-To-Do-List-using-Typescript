"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
let tasks = [];
if (fs.existsSync("data.json")) {
    const data = fs.readFileSync("data.json", "utf-8");
    tasks = JSON.parse(data).map((t) => ({
        id: Number(t.id),
        title: t.title,
        completed: t.completed
    }));
}
function saveTasks() {
    fs.writeFileSync("data.json", JSON.stringify(tasks, null, 2));
}
function addTasks(this_title) {
    const newTask = {
        id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
        title: this_title,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    console.log("✅ Task Added");
}
function listTask() {
    if (tasks.length == 0) {
        console.log("No Task Found");
        return;
    }
    tasks.forEach(task => {
        console.log(`${task.id}. ${task.title} - ${task.completed ? "✅" : "❌"}`);
    });
}
function completeTask(this_id) {
    const status = tasks.find(t => t.id === this_id);
    if (!status) {
        console.log("❗Task not Found");
        return;
    }
    status.completed = true;
    saveTasks();
    console.log("🎉 Task marked as complete!");
}
function deleteTask(this_id) {
    const index = tasks.findIndex(t => t.id === this_id);
    if (index == -1) {
        console.log("❗Task not Found");
        return;
    }
    tasks.splice(index, 1);
    saveTasks();
    console.log("🗑️ Task deleted!");
}
const command = process.argv[2];
switch (command) {
    case "add":
        const adding_title = process.argv[3];
        if (!adding_title) {
            console.log("❗Please provide a valid title");
            break;
        }
        addTasks(adding_title);
        break;
    case "complete":
        const completed_id = Number(process.argv[3]);
        if (!process.argv[3] || isNaN(completed_id)) {
            console.log("❗Please provide a valid id");
            break;
        }
        completeTask(completed_id);
        break;
    case "list":
        listTask();
        break;
    case "delete":
        const delete_id = (Number(process.argv[3]));
        if (!process.argv[3] || isNaN(delete_id)) {
            console.log("❗Please provide a valid id");
            break;
        }
        deleteTask(delete_id);
        break;
    default:
        console.log("Availabe commands:");
        console.log("add <title>");
        console.log("list");
        console.log("complete <id>");
        console.log("delete <id>");
}
