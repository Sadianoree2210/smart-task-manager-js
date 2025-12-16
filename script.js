// ================================
// Smart Internship Task Manager
// ================================

// Get HTML elements
const taskTitle = document.getElementById("taskTitle");
const priority = document.getElementById("priority");
const deadline = document.getElementById("deadline");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks on page load
displayTasks();

// Add Task Event
addTaskBtn.addEventListener("click", function () {

  if (taskTitle.value === "" || deadline.value === "") {
    alert("Please enter task title and deadline");
    return;
  }

  let task = {
    title: taskTitle.value,
    priority: priority.value,
    deadline: deadline.value,
    status: "Pending"
  };

  tasks.push(task);
  saveTasks();
  displayTasks();
  clearInputs();
});

// Display Tasks
function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    // Priority color
    let color = task.priority === "High" ? "red" :
                task.priority === "Medium" ? "orange" : "green";

    li.innerHTML = `
      <strong>${task.title}</strong><br>
      <span style="color:${color}">Priority: ${task.priority}</span><br>
      Deadline: ${task.deadline}<br>
      Status: ${task.status}<br><br>

      <button onclick="changeStatus(${index})">Change Status</button>
      <button onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

// Change Task Status
function changeStatus(index) {
  if (tasks[index].status === "Pending") {
    tasks[index].status = "In Progress";
  } else if (tasks[index].status === "In Progress") {
    tasks[index].status = "Completed";
  } else {
    tasks[index].status = "Pending";
  }

  saveTasks();
  displayTasks();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Clear input fields
function clearInputs() {
  taskTitle.value = "";
  deadline.value = "";
}
