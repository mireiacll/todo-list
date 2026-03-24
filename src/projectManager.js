import createProject from "./project.js";
import createTodo from "./todo.js";

const projects = [];
const defaultProject = createProject("Default");
projects.push(defaultProject);

function addProject(name){
    const newProject = createProject(name);
    projects.push(newProject);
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
}

function deleteTodo(projectName, todoID){
    const project = getProject(projectName);
    if(!project) return;
    project.todos = project.todos.filter(todo => todo.id !== todoID);
}

function toggleTodoComplete(projectName,todoID){
    const project = getProject(projectName);
    if(!project) return;
    const todo = project.todos.find(todo => todo.id === todoID);
    if (todo){
        todo.completed = !todo.completed;
    }
}

export {projects, addProject, getProject, addTodoToProject, deleteTodo, toggleTodoComplete}
