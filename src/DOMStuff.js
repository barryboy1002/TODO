import {createTask} from "./todo.js"
import { storeTask } from "./storage.js";

const lists = document.getElementById("list-task");
const addTaskBtn = document.getElementById("add-task-btn");
const modal = document.getElementById("task-modal");
const closeModalBtn = document.getElementById("close-modal");
const cancelBtn = document.getElementById("cancel-btn");
const taskForm = document.getElementById("task-form");
const saveBtn = document.getElementById("on-save");

function loadTaskPage(data) {
    // Load tasks from storage
    if (data) {
        for (const task of data) {
            createTaskContainer(task);
        }
    }

    // Set up event listeners
    addTaskBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);
    cancelBtn.addEventListener("click", closeModal);
    taskForm.addEventListener("submit", handleFormSubmit);

    // Close modal when clicking outside
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function openModal() {
    modal.classList.add("show");
    document.getElementById("modal-title").textContent = "Add New Task";
    taskForm.reset();
}

function closeModal() {
    modal.classList.remove("show");
}

function handleFormSubmit(e) {
    e.preventDefault();
    saveAndLoadTasks();
    closeModal();
}

function saveAndLoadTasks() {
    // Save the tasks to storage and load it to the lists
    const taskTitle = document.getElementById("tname");
    const taskDesc = document.getElementById("desc");
    const taskDate = document.getElementById("tdate");
    const taskPriority = document.getElementById("priority");
    const taskStatus = document.getElementById("status");

    const task = createTask(
        taskTitle.value,
        taskDesc.value,
        taskDate.value,
        taskPriority.value,
        taskStatus.checked
    );

    storeTask(task);
    createTaskContainer(task);
}

function createTaskContainer(task) {
    const taskContainer = document.createElement("div");
    taskContainer.className = `task-container ${task.status ? 'completed' : ''} ${task.priority.toLowerCase()}-priority`;
    taskContainer.setAttribute("data-task-id", task.id);

    const taskHeader = document.createElement("div");
    taskHeader.className = "task-header";

    const taskTitle = document.createElement("h3");
    taskTitle.className = "task-title";
    taskTitle.textContent = task.title;

    const taskMeta = document.createElement("div");
    taskMeta.className = "task-meta";

    const dueDate = document.createElement("span");
    dueDate.textContent = `Due: ${formatDate(task.dueDate)}`;

    const priority = document.createElement("span");
    priority.textContent = `Priority: ${task.priority}`;

    taskMeta.appendChild(dueDate);
    taskMeta.appendChild(priority);

    taskHeader.appendChild(taskTitle);
    taskHeader.appendChild(taskMeta);

    const taskDescription = document.createElement("p");
    taskDescription.className = "task-description";
    taskDescription.textContent = task.description || "No description";

    const taskActions = document.createElement("div");
    taskActions.className = "task-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "task-btn delete-btn";
    deleteBtn.innerHTML = `<i class="delete-icon">🗑️</i>`;
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    const editBtn = document.createElement("button");
    editBtn.className = "task-btn edit-btn";
    editBtn.innerHTML = `<i class="edit-icon">✏️</i>`;
    editBtn.addEventListener("click", () => editTask(task));

    taskActions.appendChild(deleteBtn);
    taskActions.appendChild(editBtn);

    taskContainer.appendChild(taskHeader);
    taskContainer.appendChild(taskDescription);
    taskContainer.appendChild(taskActions);

    if (lists) {
        lists.appendChild(taskContainer);
    } else {
        return "FAILED_TO_FIND_LIST";
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function deleteTask(taskId) {
    if (confirm("Are you sure you want to delete this task?")) {
        window.appFunctions.deleteTask(taskId);
        // Remove from DOM
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskElement) {
            taskElement.remove();
        }
    }
}

function editTask(task) {
    openModal();
    document.getElementById("modal-title").textContent = "Edit Task";
    // Populate form with task data
    document.getElementById("tname").value = task.title;
    document.getElementById("desc").value = task.description;
    document.getElementById("tdate").value = task.dueDate;
    document.getElementById("priority").value = task.priority;
    document.getElementById("status").checked = task.status;

    // Change save handler to update
    const originalSaveHandler = handleFormSubmit;
    taskForm.removeEventListener("submit", handleFormSubmit);
    taskForm.addEventListener("submit", (e) => {
        e.preventDefault();
        updateAndSaveTask(task.id);
        closeModal();
        taskForm.addEventListener("submit", handleFormSubmit);
    });
}

function updateAndSaveTask(taskId) {
    const taskTitle = document.getElementById("tname");
    const taskDesc = document.getElementById("desc");
    const taskDate = document.getElementById("tdate");
    const taskPriority = document.getElementById("priority");
    const taskStatus = document.getElementById("status");

    const updatedTask = {
        id: taskId,
        title: taskTitle.value,
        description: taskDesc.value,
        dueDate: taskDate.value,
        priority: taskPriority.value,
        status: taskStatus.checked
    };

    window.appFunctions.updateTask(updatedTask);

    // Update DOM
    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
    if (taskElement) {
        taskElement.remove();
    }
    createTaskContainer(updatedTask);
}

export {loadTaskPage, createTaskContainer};



