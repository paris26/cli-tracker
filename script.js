import Task from "./Task.js";
import { getUniqueID } from "./functions.js"

function parseArgs() {
  for (let i = 0; i < process.argv.length; i++) {
      if (process.argv[i] === "add") {
        new Task(nextID(),process.argv[i+1] || process.argv[i+1] );
        console.log("Task added successfully.");
      }
  }
}

Task.loadTasksFromFile();
const nextID = getUniqueID();

parseArgs();

// Task.printAllTasks();  
// next target ?  -> implement task addition