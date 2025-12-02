const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTasks();


addBtn.addEventListener("click", () => {
    addTask();
});

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const txt = input.value.trim();
    if (!txt) return;

    todos.push(txt);
    localStorage.setItem("todos", JSON.stringify(todos));
    input.value = "";
    renderTasks();
}


function renderTasks() {
    taskList.innerHTML = "";

    if (todos.length === 0) {
        emptyMsg.style.display = "block";
        return;
    }

    emptyMsg.style.display = "none";

    todos.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
            <span>${item}</span>
            <div class="actions">
                <button class="edit" onclick="editTask(${idx})">Edit</button>
                <button class="delete" onclick="deleteTask(${idx})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}


function editTask(index) {
    const updated = prompt("Edit task:", todos[index]);
    if (updated === null || updated.trim() === "") return;

    todos[index] = updated;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTasks();
}


function deleteTask(index) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTasks();
}
