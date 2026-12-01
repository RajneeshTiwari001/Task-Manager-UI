let form = document.getElementById("task-form");
let input = document.getElementById("task-input");
let taskList = document.getElementById("task-list")
let taskStatus = document.getElementById("task-status");
form.addEventListener("submit" , (event) => {
    event.preventDefault();
    let taskText = input.value.trim();
    if (taskText === ""){
        return;
    }
    
    let status = taskStatus.value;
    console.log(taskText,status);
    input.value = "";

})