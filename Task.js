import { get } from "http";
import { getUniqueID } from "./functions.js";
import fs from "fs";

export default class Task {
  static taskList = [];
  constructor(id, description, createdAt = null, updatedAt = null) {
    this.id = id;
    this.description = description;
    this.createdAt = createdAt || this.getTimeNow();
    this.updatedAt = updatedAt;
    if (createdAt === null) {
      // Only save if it's a new task
      this.saveTask();
    }
  }

  static loadTasksFromFile() {
    if (fs.existsSync("tasks.json")) {
      let rawdata = fs.readFileSync("tasks.json");
      let tasks = JSON.parse(rawdata);
      Task.taskList = tasks.map(
        (task) =>
          new Task(task.id, task.description, task.createdAt, task.updatedAt)
      );
    } else {
      Task.taskList = [];
    }
  }

  static printAllTasks() {
    Task.taskList.forEach((task) => {
      console.log(`ID: ${task.id}`);
      console.log(`Description: ${task.description}`);
      console.log(`Created At: ${task.createdAt}`);
      console.log(`Updated At: ${task.updatedAt}`);
      console.log("-----------------------");
    });
  }

  static getAllTasks() {
    return Task.taskList.map((task) => ({
      id: task.id,
      description: task.description,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    }));
  }

  saveTasktoFile() {
    let data = Task.getAllTasks();
    data.push({
      id: this.id,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    });
    let json = JSON.stringify(data, null, 2);
    fs.writeFileSync("tasks.json", json);
  }

  saveTask() {
    Task.taskList = [...Task.taskList, this];
    this.saveTasktoFile();
  }

  getTimeNow() {
    let now = new Date();
    let year = now.getFullYear();
    let month = now.getMonth() + 1;
    let date = now.getDate();

    return `${year}-${month}-${date}`;
  }
}
