function updateStats(){

let total=document.querySelectorAll(".task").length;

let completed=
document.getElementById("done").children.length;

let pending=
total-completed;

document.getElementById("total").innerText=total;
document.getElementById("completed").innerText=completed;
document.getElementById("pending").innerText=pending;

}

function addTask(){

let taskName=
document.getElementById("taskInput").value;

let priority=
document.getElementById("priority").value;

if(taskName==="") return;

let task=document.createElement("div");

task.className="task";

task.innerHTML=`
<b>${taskName}</b>
<br>
Priority: ${priority}
<br><br>

<button onclick="moveProgress(this)">
Progress
</button>

<button onclick="moveDone(this)">
Done
</button>

<button onclick="deleteTask(this)">
Delete
</button>
`;

document.getElementById("todo")
.appendChild(task);

updateStats();

}

function moveProgress(btn){

document.getElementById("progress")
.appendChild(btn.parentElement);

updateStats();

}

function moveDone(btn){

document.getElementById("done")
.appendChild(btn.parentElement);

updateStats();

}

function deleteTask(btn){

btn.parentElement.remove();

updateStats();

}
let priority =
document.getElementById("priority").value;
let dueDate =
document.getElementById("dueDate").value;