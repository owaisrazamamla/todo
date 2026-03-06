var todoInput = document.getElementById('todo-input');
var addBtn = document.getElementById('add-btn');
var todoList = document.getElementById('todo-list');

var todos = [ 
    {
        id: 1,
        task: 'Buy groceries',
        completed: false
    }
    {
        id: 2,
        task: 'Walk the dog',
        completed: false
    }
];

for (var i = 0; i < todos.length; i++) {
    var todoItem = document.createElement('div');
    todoItem.textContent = todos[i].task;
    todoList.appendChild(todoItem);
}

addBtn.addEventListener('click', function() {
    var newTask = todoInput.value;
    if (newTask) {
        var newTodo = {
            id: todos.length + 1,
            task: newTask,
            completed: false
        };
        todos.push(newTodo);
        todoInput.value = '';
        renderTodos();
    }
});
