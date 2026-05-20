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
    <span class="name">${task.name}</span>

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
  const app = document.getElementById("app");
  const taskInput = document.getElementById("taskInput") as HTMLInputElement;
  const taskList = document.querySelector(".list") as HTMLUListElement;

  const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

  // Event listener for addBtn that pushes task to the array of tasks
  // and create new task item for the taskList
  addBtn.addEventListener("click", () => {
    tasks.push({ name: taskInput.value, status: "todo" });
    createNewTask(tasks[0], taskList);
  });
  const taskItems = taskList.getElementsByClassName(
    "list-item",
  ) as HTMLCollectionOf<HTMLLIElement>;

  Array.from(taskItems).forEach((li) => {
    const editBtn = li.querySelector("#editBtn") as HTMLButtonElement;
    const deleteBtn = li.querySelector("#deleteBtn") as HTMLButtonElement;

    editBtn.addEventListener("click", () => {
      const taskName = li.querySelector(".name").textContent;

      app.insertAdjacentHTML(
        "beforeend",
        `
        <dialog open>
          <article>
            <h2>Edit Task<h2>
            <input type="text" id="taskName" name="taskName" value="${taskName}" required />
            <footer>
              <button class="secondary">
                Cancel
              </button>
              <button>Confirm</button>
            </footer>
          </article>
        </dialog>
      `,
      );
    });
  });
});
