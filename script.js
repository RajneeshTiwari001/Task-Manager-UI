// DOM Elements
let form = document.getElementById("task-form");
let input = document.getElementById("task-input");
let taskList = document.getElementById("task-list");
let taskStatus = document.getElementById("task-status");
let addTaskButton = document.querySelector(".add-task-btn");
let filterButtons = document.querySelectorAll(".filter-btn");
let searchInput = document.getElementById("search-input");

let totalTasksEl = document.getElementById("total-tasks");
let pendingTasksEl = document.getElementById("pending-tasks");
let progressTasksEl = document.getElementById("progress-tasks");
let completedTasksEl = document.getElementById("completed-tasks");

let saveTaskButton = document.getElementById("save-task-btn");
let cancelEditButton = document.getElementById("cancel-edit-btn");

// Application State
let savedTasks = localStorage.getItem("tasks");

let tasks = [];
let currentFilter = "all";
let searchQuery = "";
let editingTaskId = null;

// Load Saved Tasks
if (savedTasks) {
  tasks = JSON.parse(savedTasks);
} else {
  tasks = [
    { id: 1, title: "Complete HTML & CSS", status: "completed" },
    { id: 2, title: "Build TaskFlow Dashboard", status: "pending" },
    { id: 3, title: "Practice JavaScript", status: "progress" },
  ];
}

// Render Tasks
function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  // Status Filtering
  if (currentFilter !== "all") {
    filteredTasks = tasks.filter((task) => {
      return task.status === currentFilter;
    });
  }

  // Live Search
  filteredTasks = filteredTasks.filter((task) => {
    return task.title.toLowerCase().includes(searchQuery);
  });

  filteredTasks.forEach((task) => {
    let taskItem = document.createElement("div");
    taskItem.classList.add("task-item");
    taskItem.dataset.id = task.id;

    // Task Title
    let taskTitle = document.createElement("h3");
    taskTitle.textContent = task.title;
    taskItem.appendChild(taskTitle);

    // Task Actions
    let taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    // Status Badge
    let taskBadge = document.createElement("p");
    taskBadge.classList.add("status", task.status);

    if (task.status === "pending") {
      taskBadge.textContent = "Pending";
    } else if (task.status === "progress") {
      taskBadge.textContent = "In Progress";
    } else if (task.status === "completed") {
      taskBadge.textContent = "Completed";
    }

    taskActions.appendChild(taskBadge);

    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.type = "button";
    editBtn.classList.add("edit-btn");

    taskActions.appendChild(editBtn);

    // Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.type = "button";
    deleteBtn.classList.add("delete-btn");

    taskActions.appendChild(deleteBtn);

    taskItem.appendChild(taskActions);
    taskList.appendChild(taskItem);
  });

  updateStats();
}

// Update Dashboard Statistics
function updateStats() {
  let total = tasks.length;

  let pendingTasks = tasks.filter((task) => {
    return task.status === "pending";
  });

  let progressTasks = tasks.filter((task) => {
    return task.status === "progress";
  });

  let completedTasks = tasks.filter((task) => {
    return task.status === "completed";
  });

  totalTasksEl.textContent = total;
  pendingTasksEl.textContent = pendingTasks.length;
  progressTasksEl.textContent = progressTasks.length;
  completedTasksEl.textContent = completedTasks.length;
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter((task) => {
    return task.id !== id;
  });

  if (editingTaskId === id) {
    resetForm();
    form.classList.add("hidden");
  }

  saveTasks();
  renderTasks();
}

// Toggle Task Status
function toggleStatus(id) {
  let targetTask = tasks.find((task) => {
    return task.id === id;
  });

  if (!targetTask) {
    return;
  }

  if (targetTask.status === "pending") {
    targetTask.status = "progress";
  } else if (targetTask.status === "progress") {
    targetTask.status = "completed";
  } else if (targetTask.status === "completed") {
    targetTask.status = "pending";
  }

  if (editingTaskId === id) {
    taskStatus.value = targetTask.status;
  }

  saveTasks();
  renderTasks();
}

// Edit Task
function editTask(id) {
  let targetTask = tasks.find((task) => {
    return task.id === id;
  });

  if (!targetTask) {
    return;
  }

  editingTaskId = targetTask.id;

  saveTaskButton.textContent = "Update Task";
  cancelEditButton.classList.remove("hidden");

  input.value = targetTask.title;
  taskStatus.value = targetTask.status;

  form.classList.remove("hidden");
  input.focus();
}

// Reset Form
function resetForm() {
  editingTaskId = null;
  input.value = "";
  taskStatus.value = "pending";

  saveTaskButton.textContent = "Save Task";
  cancelEditButton.classList.add("hidden");
}

// Save Tasks to Local Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Form Submission
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  let status = taskStatus.value;

  // Create Mode
  if (editingTaskId === null) {
    let newTask = {
      id: Date.now(),
      title: taskText,
      status: status,
    };

    tasks.push(newTask);
  }

  // Edit Mode
  else {
    let targetTask = tasks.find((task) => {
      return task.id === editingTaskId;
    });

    if (!targetTask) {
      resetForm();
      return;
    }

    targetTask.title = taskText;
    targetTask.status = status;
  }

  saveTasks();
  resetForm();
  renderTasks();
});

// Add Task Button
addTaskButton.addEventListener("click", () => {
  if (editingTaskId !== null) {
    resetForm();
    form.classList.remove("hidden");
  } else {
    resetForm();
    form.classList.toggle("hidden");
  }
});

// Cancel Edit Button
cancelEditButton.addEventListener("click", () => {
  resetForm();
  form.classList.add("hidden");
});

// Filter Buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
  });
});

// Live Search
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.toLowerCase().trim();

  renderTasks();
});

// Event Delegation
taskList.addEventListener("click", (event) => {
  let taskItem = event.target.closest(".task-item");

  if (!taskItem) {
    return;
  }

  let id = Number(taskItem.dataset.id);

  if (event.target.classList.contains("edit-btn")) {
    editTask(id);
  } else if (event.target.classList.contains("delete-btn")) {
    deleteTask(id);
  } else if (event.target.classList.contains("status")) {
    toggleStatus(id);
  }
});

// Initial Rendering
renderTasks();