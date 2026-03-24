import createProject from "./project.js";
import createTodo from "./todo.js";

const projects = [];

function addProject(name){
    const newProject = createProject(name);
    projects.push(newProject);
    saveToLocalStorage();
}

function getProject(name){
    return projects.find(project => project.name === name);
}

function addTodoToProject(projectName, todoData){
    const project = getProject(projectName);
    if (!project) return;
    const newTodo=createTodo(
        todoData.title,
        todoData.description,
        todoData.dueDate,
        todoData.priority
    );
    project.todos.push(newTodo);
    saveToLocalStorage();
}

function deleteTodo(projectName, todoID){
    const project = getProject(projectName);
    if(!project) return;
    project.todos = project.todos.filter(todo => todo.id !== todoID);
    saveToLocalStorage();
}

function toggleTodoComplete(projectName,todoID){
    const project = getProject(projectName);
    if(!project) return;
    const todo = project.todos.find(todo => todo.id === todoID);
    if (todo){
        todo.completed = !todo.completed;
        saveToLocalStorage();
    }
}

function saveToLocalStorage() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

function loadFromLocalStorage() {
    const data = localStorage.getItem("projects");
    projects.length = 0; // always clear first
    if (!data) {
        // ✅ create default ONLY if no saved data
        const defaultProject = createProject("Default");
        projects.push(defaultProject);
        return;
    }
    const parsed = JSON.parse(data);
    parsed.forEach(project => {
        projects.push(project);
    });
}

export {projects, addProject, getProject, addTodoToProject, deleteTodo, toggleTodoComplete, loadFromLocalStorage}
