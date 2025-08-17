let input = document.querySelector('#input');
let taskList = document.querySelector('#tasklist');
let button = document.querySelector('#button2');

function saveTasks() {
    const tasks = [];
    const items = taskList.querySelectorAll('li');
    items.forEach(item => {
        const completedTask = item.style.textDecoration === 'line-through';
        tasks.push({text: item.textContent, completed: completedTask});
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    if (tasks) {
        tasks.forEach(task => {
            const submittedTask = document.createElement('li');
            submittedTask.textContent = task.text;
            if (task.completed) {
                submittedTask.style.textDecoration = 'line-through';
            }
            taskList.appendChild(submittedTask);
            submittedTask.addEventListener('dblclick', () => {
                submittedTask.remove();
                saveTasks();
            });
            submittedTask.addEventListener('click', () => {
                if (submittedTask.style.textDecoration === 'line-through') {
                    submittedTask.style.textDecoration = 'none';
                } else {
                    submittedTask.style.textDecoration = 'line-through';
                }
                saveTasks();
            });
        });
    }
}

if (button && input && taskList) {
    button.addEventListener('click', () => {
        const taskItem = input.value;
        const submittedTask = document.createElement('li');
        submittedTask.textContent = taskItem;
        taskList.appendChild(submittedTask);
        input.value = '';

        submittedTask.addEventListener('dblclick', () => {
            submittedTask.remove();
            saveTasks();
        });

        submittedTask.addEventListener('click', () => {
            if (submittedTask.style.textDecoration === 'line-through') {
                    submittedTask.style.textDecoration = 'none';
                } else {
                    submittedTask.style.textDecoration = 'line-through';
                }
                saveTasks();
        });
        saveTasks();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});