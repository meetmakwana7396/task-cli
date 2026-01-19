#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const taskStore_1 = require("./taskStore");
const args = process.argv.slice(2);
const command = args[0];
function nextId(tasks) {
    return tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
}
function main() {
    if (command?.startsWith("mark-")) {
        const taskId = parseInt(args[1] || "");
        const tasks = (0, taskStore_1.readTasks)();
        const task = tasks.find((t) => t.id === taskId);
        if (!task) {
            console.log("❌ Task not found");
            return;
        }
        task.status = command.split("mark-")[1];
        (0, taskStore_1.writeTasks)(tasks);
        console.log(`✅ Task status updated successfully (ID: ${task.id})`);
        return;
    }
    switch (command) {
        case "add": {
            const title = args[1];
            const status = args[2] || "todo";
            if (!title) {
                console.log("❌ Please provide a task title");
                break;
            }
            const tasks = (0, taskStore_1.readTasks)();
            const task = {
                id: nextId(tasks),
                description: title,
                status,
                createdAt: new Date(),
            };
            tasks.push(task);
            (0, taskStore_1.writeTasks)(tasks);
            console.log(`✅ Task added successfully (ID: ${task.id})`);
            break;
        }
        case "list": {
            const taskStatus = args[1];
            const tasks = (0, taskStore_1.readTasks)();
            let tasksToList = [];
            if (taskStatus) {
                const filteredTasks = tasks.filter((task) => task.status === taskStatus);
                tasksToList = filteredTasks;
            }
            else {
                tasksToList = tasks;
            }
            if (tasksToList.length === 0) {
                console.log("❌ No tasks found");
                break;
            }
            tasksToList.forEach((task) => {
                console.log(`${task.id}: ${task.description} - ${task.status}`);
            });
            break;
        }
        case "delete": {
            const id = parseInt(args[1] || "");
            if (!id) {
                console.log("❌ Please provide a task ID");
                break;
            }
            const tasks = (0, taskStore_1.readTasks)();
            const task = tasks.find((t) => t.id === id);
            if (!task) {
                console.log("❌ Task not found");
                break;
            }
            tasks.splice(tasks.indexOf(task), 1);
            (0, taskStore_1.writeTasks)(tasks);
            console.log(`✅ Task removed successfully (ID: ${id})`);
            break;
        }
        case "update": {
            const taskID = parseInt(args[1] || "");
            const title = args[2];
            console.log(taskID, title);
            if (!taskID) {
                console.log("❌ Please provide a task ID");
                break;
            }
            const tasks = (0, taskStore_1.readTasks)();
            const task = tasks.find((t) => t.id === taskID);
            if (!task) {
                console.log("❌ Task not found");
                break;
            }
            if (!title) {
                console.log("❌ Please provide a task title");
                break;
            }
            task.description = title;
            task.updatedAt = new Date();
            (0, taskStore_1.writeTasks)(tasks);
            console.log(`✅ Task updated successfully (ID: ${taskID})`);
            break;
        }
    }
}
main();
//# sourceMappingURL=index.js.map