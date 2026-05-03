// seleção de elementos
const todoForm = document.querySelector("#toDo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#toDo-list");  
const editForm = document.querySelector("#edit-form");
const editInput = document.querySelector("#edit-input");
const cancelEditBtn = document.querySelector("#cancel-edit-button");
const filterSelect = document.querySelector("#filter-select");
const searchInput = document.querySelector("#search-input");
const eraseBtn = document.querySelector("#erase-button");

let oldInputValue;

// Funções 
const getTodosLocalStorage = () => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    return todos;
};

const loadTodos = () => {
    const todos = getTodosLocalStorage();
    todos.forEach((todo) => {
        saveToDo(todo.text, todo.done);
    });
};

const saveTodoLocalStorage = (todo) => {
    const todos = getTodosLocalStorage();
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
};

const removeTodoLocalStorage = (todoText) => {
    const todos = getTodosLocalStorage();
    const filteredTodos = todos.filter((todo) => todo.text !== todoText);
    localStorage.setItem("todos", JSON.stringify(filteredTodos));
};

const updateTodoStatusLocalStorage = (todoText, done) => {
    const todos = getTodosLocalStorage();
    todos.forEach((todo) => {
        if (todo.text === todoText) {
            todo.done = done;
        }
    });
    localStorage.setItem("todos", JSON.stringify(todos));
};

const updateTodoTextLocalStorage = (oldText, newText) => {
    const todos = getTodosLocalStorage();
    todos.forEach((todo) => {
        if (todo.text === oldText) {
            todo.text = newText;
        }
    });
    localStorage.setItem("todos", JSON.stringify(todos));
};

const saveToDo = (text, done = false) => {
    const toDo = document.createElement("div");
    toDo.classList.add("toDo");
    if (done) {
        toDo.classList.add("done");
    }

    const toDoTitle = document.createElement("h3");
    toDoTitle.innerText = text;
    toDo.appendChild(toDoTitle);

    const doneBtn = document.createElement("button");
    doneBtn.classList.add("finish-toDo");
    doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    toDo.appendChild(doneBtn);

    const editBtn = document.createElement("button");
    editBtn.classList.add("edit-toDo");
    editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
    toDo.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("remove-toDo");
    deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    toDo.appendChild(deleteBtn);

    todoList.appendChild(toDo);
    todoInput.value = "";
    todoInput.focus();
};

const toggleForms = () => {
    editForm.classList.toggle("hide");
    todoForm.classList.toggle("hide");
    todoList.classList.toggle("hide"); 
};

const updateToDo = (text) => {
    const toDos = document.querySelectorAll(".toDo");

    toDos.forEach((toDo) => {
        let todoTitle = toDo.querySelector("h3");

        if (todoTitle.innerText === oldInputValue) {
            todoTitle.innerText = text;
            updateTodoTextLocalStorage(oldInputValue, text);
        }
    });
};

const getSearchTodos = (search) => {
    const todos = document.querySelectorAll(".toDo");

    todos.forEach((todo) => {
       
        let todoTitle = todo.querySelector("h3").innerText.toLowerCase();
        const normalizedSearch = search.toLowerCase();

        todo.style.display = "flex";

        if (!todoTitle.includes(normalizedSearch)) {
            todo.style.display = "none";
        }
    });
};

// Eventos
todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputValue = todoInput.value;

    if (inputValue) {
        saveToDo(inputValue);
        saveTodoLocalStorage({ text: inputValue, done: false });
    }
});

document.addEventListener("click", (e) => {
    const targetEl = e.target;
    const parentEl = targetEl.closest(".toDo");
    let todoTitle;

    if (parentEl) {
        todoTitle = parentEl.querySelector("h3").innerText;
    }

    if (targetEl.classList.contains("finish-toDo") || targetEl.parentElement.classList.contains("finish-toDo")) {
        parentEl.classList.toggle("done");
        updateTodoStatusLocalStorage(todoTitle, parentEl.classList.contains("done"));
    }

    if (targetEl.classList.contains("remove-toDo") || targetEl.parentElement.classList.contains("remove-toDo")) {
        parentEl.remove();
        removeTodoLocalStorage(todoTitle);
    }

    if (targetEl.classList.contains("edit-toDo") || targetEl.parentElement.classList.contains("edit-toDo")) {
        toggleForms();
        editInput.value = todoTitle;
        oldInputValue = todoTitle;
    }
});

cancelEditBtn.addEventListener("click", (e) => {
    e.preventDefault();
    toggleForms();
});

editForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const editInputValue = editInput.value;

    if (editInputValue) {
        updateToDo(editInputValue);
    }

    toggleForms();
});

document.addEventListener("DOMContentLoaded", loadTodos);

filterSelect.addEventListener("change", (e) => {
    const filterValue = e.target.value;
    const todos = document.querySelectorAll(".toDo");
    
    todos.forEach((todo) => {
        switch (filterValue) {
            case "all":
                todo.style.display = "flex";
                break;
            case "done":
                todo.style.display = todo.classList.contains("done") ? "flex" : "none";
                break;
            case "undone":
                todo.style.display = !todo.classList.contains("done") ? "flex" : "none";
                break;
        }
    });
});

searchInput.addEventListener("keyup", (e) => {
    const search = e.target.value;
    getSearchTodos(search);
});

eraseBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchInput.value = "";
    getSearchTodos(""); 
});