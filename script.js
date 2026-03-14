const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const dueDateInput = document.getElementById('dueDateInput');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">${task.text} ${task.dueDate ? '(' + task.dueDate + ')' : ''}</span>
            <button onclick="toggleComplete(${index})">✔</button>
            <button onclick="deleteTask(${index})">🗑</button>
        `;
        taskList.appendChild(li);
    });
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    tasks.push({
        text: taskInput.value,
        dueDate: dueDateInput.value,
        completed: false
    });
    saveTasks();
    renderTasks();
    taskInput.value = '';
    dueDateInput.value = '';
});

renderTasks();
