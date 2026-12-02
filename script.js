let form = document.getElementById("task-form");
let input = document.getElementById("task-input");
let taskList = document.getElementById("task-list");
let taskStatus = document.getElementById("task-status");
form.addEventListener("submit", (event) => {
   event.preventDefault();
  let taskText = input.value.trim();
  if (taskText === "") {
    return;
  }

  let status = taskStatus.value;
  console.log(taskText, status);
  let taskItem = document.createElement("div");
  taskItem.classList.add("task-item");
  let taskTitle = document.createElement("h3");
  taskTitle.textContent = taskText;
  taskItem.appendChild(taskTitle);
  let taskBadge = document.createElement("p");
  taskBadge.classList.add("status", status);
  taskBadge.textContent = status;
  taskItem.appendChild(taskBadge);

  taskList.appendChild(taskItem);

  input.value = "";
});
