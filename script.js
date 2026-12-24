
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

let savedTasks = localStorage.getItem("tasks");

let tasks = [];
let currentFilter = "all";
let searchQuery = "";

if (savedTasks) {
  tasks = JSON.parse(savedTasks);
} else {
  tasks = [
    { id: 1, title: "Complete HTML & CSS", status: "completed" },
    { id: 2, title: "Build TaskFlow Dashboard", status: "pending" },
    { id: 3, title: "Practice JavaScript", status: "progress" },
  ];
}


function renderTasks() {
  taskList.innerHTML = "";


  let filteredTasks = tasks;

  if (currentFilter !== "all") {
    filteredTasks = tasks.filter((task) => {
      return task.status === currentFilter;
    });
  }
filteredTasks = filteredTasks.filter((task) => {
  return task.title.toLowerCase().includes(searchQuery);
});

  
  filteredTasks.forEach((task) => {
    let taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    let taskTitle = document.createElement("h3");
    taskTitle.textContent = task.title;
    taskItem.appendChild(taskTitle);

    let taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    let taskBadge = document.createElement("p");
    taskBadge.classList.add("status", task.status);

    if (task.status === "pending") {
      taskBadge.textContent = "Pending";
    } else if (task.status === "progress") {
      taskBadge.textContent = "In Progress";
    } else if (task.status === "completed") {
      taskBadge.textContent = "Completed";
    }

    taskBadge.addEventListener("click", () => {
      toggleStatus(task.id);
    });

    taskActions.appendChild(taskBadge);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });

    taskActions.appendChild(deleteBtn);
    taskItem.appendChild(taskActions);

    taskList.appendChild(taskItem);
  });

  updateStats();
}

function updateStats() {
  let total = tasks.length;

  let pendingTasks = tasks.filter((task) => {
    return task.status === "pending";
  });
  let pending = pendingTasks.length;

  let progressTasks = tasks.filter((task) => {
    return task.status === "progress";
  });
  let progress = progressTasks.length;

  let completedTasks = tasks.filter((task) => {
    return task.status === "completed";
  });
  let completed = completedTasks.length;

  totalTasksEl.textContent = total;
  pendingTasksEl.textContent = pending;
  progressTasksEl.textContent = progress;
  completedTasksEl.textContent = completed;
}


function deleteTask(id) {
  tasks = tasks.filter((task) => {
    return task.id !== id;
  });

  saveTasks();
  renderTasks();
}


function toggleStatus(id) {
  let targetTask = tasks.find((task) => {
    return task.id === id;
  });

  if (targetTask.status === "pending") {
    targetTask.status = "progress";
  } else if (targetTask.status === "progress") {
    targetTask.status = "completed";
  } else if (targetTask.status === "completed") {
    targetTask.status = "pending";
  }

  saveTasks();
  renderTasks();
}


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  let status = taskStatus.value;

  let newTask = {
    id: Date.now(),
    title: taskText,
    status: status,
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();

  input.value = "";
});


addTaskButton.addEventListener("click", () => {
  form.classList.toggle("hidden");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;


    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    console.log(currentFilter);

    renderTasks();
  });
});
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.toLowerCase().trim();
  console.log(searchQuery);
  renderTasks();
});


renderTasks();
