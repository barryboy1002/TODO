import { createTask, setDate, setPriority } from "./todo.js";
import { storeTask, showData, updateTask, deleteTask } from "./storage.js";
import { loadTaskPage } from "./DOMStuff.js";
import './styles.css';

let taskList = showData();

if (taskList !== "NO_TASK_FOUND") {
    loadTaskPage(taskList);
} else {
    loadTaskPage();
}

// Export functions for use in DOMStuff.js
window.appFunctions = {
    updateTask,
    deleteTask
};
