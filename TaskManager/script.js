function addTask()
{
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if(taskText === "")
    {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
    `
    <span>${taskText}</span>

    <div class="buttons">
        <button class="complete" onclick="completeTask(this)">Done</button>
        <button class="edit" onclick="editTask(this)">Edit</button>
        <button class="delete" onclick="deleteTask(this)">Delete</button>
    </div>
    `;

    document.getElementById("pendingTasks").appendChild(li);

    taskInput.value = "";
}

function completeTask(button)
{
    let li = button.parentElement.parentElement;

    button.remove();

    document.getElementById("completedTasks").appendChild(li);
}

function editTask(button)
{
    let li = button.parentElement.parentElement;

    let span = li.querySelector("span");

    let updatedTask = prompt("Edit Task", span.innerText);

    if(updatedTask !== null && updatedTask.trim() !== "")
    {
        span.innerText = updatedTask;
    }
}

function deleteTask(button)
{
    let li = button.parentElement.parentElement;

    li.remove();
}