document.getElementById('todo-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const task = document.getElementById('todo-input').value;
  const date = document.getElementById('date-input').value;
  if (task && date) {
    addTodo(task, date);
  }
});

function addTodo(task, date) {
  const todoList = document.getElementById('todo-list');
  const todoItem = document.createElement('div');
  todoItem.innerHTML = `
    <span>${task} (Due: ${date})</span>
    <button onclick="this.parentElement.remove()">Delete</button>
  `;
  todoList.appendChild(todoItem);
}