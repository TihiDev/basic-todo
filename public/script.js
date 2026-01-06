console.log("Script loaded");
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

let todos = [];

addBtn.addEventListener('click',() => {
    const text = input.value;
    if (text == "") return; 

    todos.push({
        text: text, 
        done: false
    }); 
    input.value = ""; 
    renderTodos();
});

function renderTodos() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement('li'); 

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;

        checkbox.addEventListener('change', () => {
            todo.done = checkbox.checked
            renderTodos();

        })
        const span = document.createElement('span');
        span.textContent = todo.text;

        if (todo.done) {
            span.classList.add('done');
        }

        li.appendChild(checkbox);
        li.appendChild(span);   
        list.appendChild(li);  
    }
)};