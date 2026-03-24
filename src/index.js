import {
  addProject,
  addTodoToProject
} from "./projectManager.js";

import { renderProjects, renderTodos } from "./dom.js";

// setup test data
addProject("Work");

addTodoToProject("Default", {
  title: "Study JS",
  description: "Todo project",
  dueDate: "2026-03-30",
  priority: "high"
});

addTodoToProject("Work", {
  title: "Meeting",
  description: "Team sync",
  dueDate: "2026-03-25",
  priority: "medium"
});

const form = document.getElementById("todo-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  addTodoToProject("Default", {
    title,
    description,
    dueDate,
    priority
  });

  renderTodos("Default");

  form.reset(); // clear inputs
});

// render UI
renderProjects();
renderTodos("Default");