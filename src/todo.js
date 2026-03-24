let currentId = 0;

function createTodo(title, description,dueDate, priority){
    return{
        id: currentId++,
        title,
        description,
        dueDate,
        priority,
        completed: false,
    };
}

export default createTodo;