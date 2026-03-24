import { projects, deleteTodo, toggleTodoComplete } from "./projectManager.js";

function renderProjects(){
    const projectList = document.getElementById("project-list");
    while (projectList.firstChild){
        projectList.removeChild(projectList.firstChild);
    }
    projects.forEach(project =>{
        const div = document.createElement("div");
        div.textContent = project.name;
        div.style.cursor = "pointer";
        div.addEventListener("click",()=>{
            renderTodos(project.name);
        });
        projectList.appendChild(div);
    });
}

function renderTodos(projectName){
    const todoList = document.getElementById("todo-list");
    while (todoList.firstChild){
        todoList.removeChild(todoList.firstChild);
    }
    const project = projects.find(p=>p.name === projectName);
    if(!project) return;
    project.todos.forEach(todo => {
        const container = document.createElement("div");
        const text = document.createElement("span");
        text.textContent = `${todo.title} - ${todo.dueDate} (${todo.priority})`;
        if (todo.completed) {
            text.style.textDecoration = "line-through";
        }

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";
        completeBtn.addEventListener("click", () => {
        toggleTodoComplete(projectName, todo.id);
        renderTodos(projectName); // refresh UI
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", () => {
        deleteTodo(projectName, todo.id);
        renderTodos(projectName); // refresh UI
        });

        container.appendChild(text);
        container.appendChild(completeBtn);
        container.appendChild(deleteBtn);
        todoList.appendChild(container);
        })
}
export {renderProjects, renderTodos}