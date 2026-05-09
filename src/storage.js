function storeTask(task) {
    const tasks = getAllTasks();
    if (!task.id) {
        task.id = Date.now(); // Use timestamp as unique ID
    }
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getAllTasks() {
    const jsonString = localStorage.getItem("tasks");
    if (jsonString) {
        return JSON.parse(jsonString);
    } else {
        return [];
    }
}

function showData() {
    const tasks = getAllTasks();
    if (tasks.length > 0) {
        return tasks;
    } else {
        return "NO_TASK_FOUND";
    }
}

function updateTask(updatedTask) {
    const tasks = getAllTasks();
    const index = tasks.findIndex(task => task.id === updatedTask.id);
    if (index !== -1) {
        tasks[index] = updatedTask;
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}

function deleteTask(taskId) {
    const tasks = getAllTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    localStorage.setItem("tasks", JSON.stringify(filteredTasks));
}

export {storeTask, showData, updateTask, deleteTask, getAllTasks};