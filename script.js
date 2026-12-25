const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const remainingCount = document.getElementById('remaining-count');
const filterButtons = document.querySelectorAll('.filter');
const deleteCompletedButton = document.getElementById('delete-completed');

let tasks = [];
let currentFilter = 'all';
let nextTaskId = 1;

function renderTasks() {
  taskList.innerHTML = '';

  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  visibleTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-check';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'تحديد المهمة كمكتملة');
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.title;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-task';
    removeButton.textContent = '×';
    removeButton.setAttribute('aria-label', 'حذف المهمة');
    removeButton.addEventListener('click', () => {
      tasks = tasks.filter((currentTask) => currentTask.id !== task.id);
      renderTasks();
    });

    item.append(checkbox, text, removeButton);
    taskList.appendChild(item);
  });

  emptyState.hidden = tasks.length > 0;
  remainingCount.textContent = tasks.filter((task) => !task.completed).length;
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }

  tasks.push({ id: nextTaskId++, title, completed: false });
  taskInput.value = '';
  renderTasks();
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle('active', filterButton === button);
    });
    renderTasks();
  });
});

deleteCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.completed);
  renderTasks();
});

renderTasks();
