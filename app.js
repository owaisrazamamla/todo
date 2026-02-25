var todoContainer =document.getElementById('todo_container');

function editTodo(button) {
    var todoText = button.parentElement;
    var todoP = todoText.querySelector('p');
    var newText = todoInput.innerHTML = prompt('Edit your todo item:', todoP.innerHTML);

    if (newText !== null) {
        todoP.innerHTML = newText;
    }
}


function deleteTodo(button) {
    var todoText = button.parentElement;
    todoContainer.removeChild(todoText);
}
function addTodo() {
    var todoInput = document.getElementById('todoInput');

     if(todoInput.value === '') {
        alert('Please enter a todo item');
        return;
    }

    var todoText = document.createElement('div');
    todoText.setAttribute('class', 'todoText');

    var newTodo = document.createElement('p');
    newTodo.innerHTML = todoInput.value;

    todoText.appendChild(newTodo);
    todoContainer.appendChild(todoText);

    todoInput.value = '';
  
        var deleteButton = document.createElement('button');
        deleteButton.setAttribute('class', 'deleteButton');
        deleteButton.setAttribute('onclick', 'deleteTodo(this)');
        deleteButton.innerText = 'Delete';
        todoText.appendChild(deleteButton);

        var editButton = document.createElement('button');
        editButton.setAttribute('class', 'editButton');
        editButton.setAttribute('onclick', 'editTodo(this)');
        editButton.innerText = 'Edit';
        todoText.appendChild(editButton);
    }
