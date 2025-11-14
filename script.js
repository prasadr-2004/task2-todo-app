// Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const countEl = document.getElementById('count');
const clearCompletedBtn = document.getElementById('clearCompleted');

let tasks = []; // array of {id, text, completed}

// Load from localStorage if present
function loadTasks() {
  try {
    const raw = localStorage.getItem('todo_tasks');
    tasks = raw ? JSON.parse(raw) : [];
  } catch (e) {
    tasks = [];
  }
}

// Save to localStorage
function saveTasks() {
  localStorage.setItem('todo_tasks', JSON.stringify(tasks));
}

// Create a DOM node for a task
function createTaskNode(task) {
  const li = document.createElement('li');
  li.className = 'task-item' + (task.completed ? ' completed' : '');
  li.dataset.id = task.id;

  const left = document.createElement('div');
  left.className = 'task-left';

  const cb = document.createElement('span');
  cb.className = 'checkbox';
  cb.setAttribute('role','button');
  cb.setAttribute('aria-label', task.completed ? 'Mark as incomplete' : 'Mark as complete');

  const text = document.createElement('div');
  text.className = 'task-text';
  text.textContent = task.text;

  left.appendChild(cb);
  left.appendChild(text);

  const actions = document.createElement('div');
  actions.className = 'actions';

  const del = document.createElement('button');
  del.className = 'action-btn delete';
  del.textContent = 'Delete';
  del.setAttribute('aria-label','Delete task');

  actions.appendChild(del);

  li.appendChild(left);
  li.appendChild(actions);

  return li;
}

// Render the entire list
function render() {
  taskList.innerHTML = '';
  tasks.forEach(t => {
    taskList.appendChild(createTaskNode(t));
  });
  countEl.textContent = `${tasks.filter(t => !t.completed).length} tasks remaining`;
}

// Add a new task
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const newTask = {
    id: Date.now().toString(),
    text: trimmed,
    completed: false
  };
  tasks.unshift(newTask); // newest on top
  saveTasks();
  render();
}

// Toggle completed
function toggleTask(id) {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return;
  tasks[idx].completed = !tasks[idx].completed;
  saveTasks();
  render();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

// Clear completed tasks
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  render();
}

// Event listeners
addBtn.addEventListener('click', () => {
  addTask(taskInput.value);
  taskInput.value = '';
  taskInput.focus();
});

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask(taskInput.value);
    taskInput.value = '';
  }
});

// event delegation for toggling and delete
taskList.addEventListener('click', (e) => {
  const li = e.target.closest('.task-item');
  if (!li) return;
  const id = li.dataset.id;

  // if clicked delete button
  if (e.target.classList.contains('delete')) {
    deleteTask(id);
    return;
  }

  // if clicked checkbox area or text -> toggle
  if (e.target.classList.contains('checkbox') || e.target.classList.contains('task-text') || e.target.closest('.task-left')) {
    toggleTask(id);
  }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

// Init
function init() {
  loadTasks();
  render();
}

init();
