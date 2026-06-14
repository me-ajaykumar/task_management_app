let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function login(){

let username =
document.getElementById("username").value;

if(username === ""){
alert("Enter Username");
return;
}

document.getElementById("loginSection").style.display="none";

document.getElementById("appSection").style.display="block";

document.getElementById("welcome").innerHTML =
"Welcome, " + username;

displayTasks();
}

function addTask(){

let taskInput =
document.getElementById("taskInput");

if(taskInput.value.trim()===""){
alert("Enter a Task");
return;
}

tasks.push({
text:taskInput.value,
completed:false
});

saveTasks();

taskInput.value="";

displayTasks();
}

function displayTasks(){

let taskList =
document.getElementById("taskList");

taskList.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=`

<span class="${task.completed ? 'completed':''}">
${task.text}
</span>

<div class="actions">

<button onclick="completeTask(${index})">
✓
</button>

<button onclick="editTask(${index})">
Edit
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});

document.getElementById("taskCount").innerText =
tasks.length;
}

function completeTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();

displayTasks();
}

function editTask(index){

let updatedTask =
prompt("Edit Task", tasks[index].text);

if(updatedTask !== null){

tasks[index].text =
updatedTask;

saveTasks();

displayTasks();

}
}

function deleteTask(index){

if(confirm("Delete this task?")){

tasks.splice(index,1);

saveTasks();

displayTasks();

}
}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}