const PLANNER_KEY = 'plannerData';

function getPlannerTasks() {
  return window.loadData ? window.loadData(PLANNER_KEY, []) : [];
}

function savePlannerTasks(tasks) {
  if (window.saveData) {
    window.saveData(PLANNER_KEY, tasks);
  } else {
    localStorage.setItem(PLANNER_KEY, JSON.stringify(tasks));
  }
}

function renderPlanner() {
  const list = document.getElementById('planner-list');
  list.innerHTML = '';

  const tasks = getPlannerTasks();
  if (!tasks.length) {
    list.innerHTML = '<p>No tasks planned yet.</p>';
    return;
  }

  tasks.forEach((task, index) => {
    const item = document.createElement('div');
    item.className = 'note-item';

    const taskCheckbox = document.createElement('input');
    taskCheckbox.type = 'checkbox';
    taskCheckbox.checked = task.completed || false;
    taskCheckbox.className = 'note-checkbox';

    const text = document.createElement('div');
    text.className = 'note-text';
    if (task.completed) text.classList.add('completed');
    text.innerHTML = `<h3>${task.title}</h3><p>${task.date} ${task.time} - ${task.completed ? 'Done' : 'Pending'}</p>`;

    taskCheckbox.addEventListener('change', () => {
      tasks[index].completed = taskCheckbox.checked;
      savePlannerTasks(tasks);
      renderPlanner();
    });

    const action = document.createElement('div');
    action.className = 'note-actions';

    const toggle = document.createElement('button');
    toggle.className = 'action-btn edit-btn';
    toggle.textContent = task.completed ? 'Undo' : 'Complete';
    toggle.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      savePlannerTasks(tasks);
      renderPlanner();
    });

    const del = document.createElement('button');
    del.className = 'action-btn delete-btn';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      tasks.splice(index, 1);
      savePlannerTasks(tasks);
      renderPlanner();
    });

    action.append(toggle, del);
    item.append(taskCheckbox, text, action);
    list.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const titleInput = document.getElementById('planner-title');
  const dateInput = document.getElementById('planner-date');
  const timeInput = document.getElementById('planner-time');
  const addButton = document.getElementById('planner-add-btn');

  addButton.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;

    if (!title || !date || !time) {
      alert('Fill all fields');
      return;
    }

    const tasks = getPlannerTasks();
    tasks.push({ title, date, time, completed: false });
    savePlannerTasks(tasks);

    titleInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
    renderPlanner();
  });

  renderPlanner();
});