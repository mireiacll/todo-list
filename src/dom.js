import { projects, deleteTodo, toggleTodoComplete } from "./projectManager.js";

let currentProject = "Default";
let expandedTodoId = null;
let editingTodoId = null;

function renderProjects(){
    const projectList = document.getElementById("project-list");
    while (projectList.firstChild){
        projectList.removeChild(projectList.firstChild);
    }
    projects.forEach(project =>{
        const div = document.createElement("div");
        div.textContent = project.name;
        div.style.cursor = "pointer";
        if (project.name === currentProject) {
            div.style.fontWeight = "bold";
            div.style.backgroundColor = "#ddd";
        }

        div.addEventListener("click",()=>{
            currentProject = project.name;
            renderProjects();   
            renderTodos(currentProject);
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
        container.addEventListener("click", () => {
            if (expandedTodoId === todo.id) {
                expandedTodoId = null; // collapse
            } else {
                expandedTodoId = todo.id; // expand
            }
            renderTodos(projectName);
        });
        const text = document.createElement("span");
        text.textContent = `${todo.title} - ${todo.dueDate} (${todo.priority})`;
        if (todo.priority === "high") {
            container.style.borderLeft = "5px solid red";
        } else if (todo.priority === "medium") {
            container.style.borderLeft = "5px solid orange";
        } else if (todo.priority === "low") {
            container.style.borderLeft = "5px solid green";
        }
        if (todo.completed) {
            text.style.textDecoration = "line-through";
        }

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✔";
        completeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleTodoComplete(projectName, todo.id);
            renderTodos(projectName);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            deleteTodo(projectName, todo.id);
            renderTodos(projectName);
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            editingTodoId = todo.id;
            renderTodos(projectName);
        });

        container.appendChild(text);
        if (expandedTodoId === todo.id) {
            // 🟡 EDIT MODE
            if (editingTodoId === todo.id) {
                const form = document.createElement("div");

                const titleInput = document.createElement("input");
                titleInput.value = todo.title;

                const descInput = document.createElement("input");
                descInput.value = todo.description;

                const dateInput = document.createElement("input");
                dateInput.type = "date";
                dateInput.value = todo.dueDate;

                const priorityInput = document.createElement("select");
                ["high", "medium", "low"].forEach(level => {
                    const option = document.createElement("option");
                    option.value = level;
                    option.textContent = level;

                    if (level === todo.priority) {
                        option.selected = true;
                    }

                    priorityInput.appendChild(option);
                });

                const saveBtn = document.createElement("button");
                saveBtn.textContent = "Save";

                saveBtn.addEventListener("click", (e) => {
                    e.stopPropagation();

                    // update values
                    todo.title = titleInput.value;
                    todo.description = descInput.value;
                    todo.dueDate = dateInput.value;
                    todo.priority = priorityInput.value;

                    editingTodoId = null;

                    // ⚠️ IMPORTANT: save to localStorage
                    localStorage.setItem("projects", JSON.stringify(projects));

                    renderTodos(projectName);
                });

                form.appendChild(titleInput);
                form.appendChild(descInput);
                form.appendChild(dateInput);
                form.appendChild(priorityInput);
                form.appendChild(saveBtn);

                container.appendChild(form);
            }

            // 🟢 NORMAL VIEW
            else {
                const details = document.createElement("div");

                const desc = document.createElement("p");
                desc.textContent = "Description: " + todo.description;

                const priority = document.createElement("p");
                priority.textContent = "Priority: " + todo.priority;

                details.appendChild(desc);
                details.appendChild(priority);

                container.appendChild(details);
            }
        }

        if (todo.completed) {
            text.style.textDecoration = "line-through";
            container.style.opacity = "0.6";
        }

        container.appendChild(completeBtn);
        container.appendChild(deleteBtn);
        container.appendChild(editBtn);
        todoList.appendChild(container);
        })
}
export {renderProjects, renderTodos, currentProject}