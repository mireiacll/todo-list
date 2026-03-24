import { projects, addProject, addTodoToProject, loadFromLocalStorage } from "./projectManager.js";
import { renderProjects, renderTodos, currentProject } from "./dom.js";


loadFromLocalStorage();

if (!projects.find(p => p.name === "Work")) {
  addProject("Work");
}

// Default project
const defaultProject = projects.find(p => p.name === "Default");

if (defaultProject && defaultProject.todos.length === 0) {
  addTodoToProject("Default", {
    title: "Study JS",
    description: "Todo project",
    dueDate: "2026-03-30",
    priority: "high"
  });
}

// Work project
const workProject = projects.find(p => p.name === "Work");

if (workProject && workProject.todos.length === 0) {
  addTodoToProject("Work", {
    title: "Meeting",
    description: "Team sync",
    dueDate: "2026-03-25",
    priority: "medium"
  });
}

const form = document.getElementById("todo-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  addTodoToProject(currentProject, {
    title,
    description,
    dueDate,
    priority
  });

  renderTodos(currentProject);

  form.reset(); // clear inputs
});

const projectForm = document.getElementById("project-form");

projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("project-name").value;
    addProject(name);
    renderProjects();
    projectForm.reset();
});

// render UI
renderProjects();
renderTodos("Default");