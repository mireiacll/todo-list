import {
  projects,
  addProject,
  addTodoToProject,
  deleteTodo,
  toggleTodoComplete
} from "./projectManager";

// setup
addProject("Work");

addTodoToProject("Default", {
  title: "Study JS",
  description: "Todo project",
  dueDate: "2026-03-30",
  priority: "high"
});

// get the id of first todo
const todoId = projects[0].todos[0].id;

// toggle complete
toggleTodoComplete("Default", todoId);

// delete it
deleteTodo("Default", todoId);

console.log(projects);