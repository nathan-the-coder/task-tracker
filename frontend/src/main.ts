import "./style.scss";

interface Task {
  name: string;
  desc: string | null;
  status: "todo" | "inprogress" | "done";
}

const tasks: Task[] = [];

document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput") as HTMLInputElement;
  const addBtn = document.getElementById("addBtn") as HTMLButtonElement;

  addBtn.addEventListener("click", () => {
    tasks.push({ name: taskInput.value, desc: null, status: "todo" });
  });
});
