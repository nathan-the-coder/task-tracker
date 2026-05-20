import "./style.scss";

interface Task {
  name: string;
  status: "todo" | "inprogress" | "done";
}

const tasks: Task[] = [];

function createNewTask(task: Task, taskList: HTMLUListElement) {
  const taskItem = document.createElement("li");
  taskItem.classList.add("list-item");
  taskItem.innerHTML = `
    <span id="name">${task.name}</span>

    <div>
        <button class="outline" type="button" id="editBtn">
            Edit
        </button>
        <button
            class="outline secondary"
            type="button"
            id="deleteBtn"
        >
            Delete
        </button>
    </div>
  `;
  taskList.appendChild(taskItem);
}

document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput") as HTMLInputElement;
  const taskList = document.querySelector(".list") as HTMLUListElement;
  const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

  addBtn.addEventListener("click", () => {
    tasks.push({ name: taskInput.value, status: "todo" });
    createNewTask(tasks[0], taskList);
  });
});
