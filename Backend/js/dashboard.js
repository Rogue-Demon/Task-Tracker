function safeLoad(key, defaultValue) {
  return window.loadData ? window.loadData(key, defaultValue) : defaultValue;
}

function renderDashboard() {
  const notes = safeLoad('notesData', []);
  const habits = safeLoad('habitsData', []);
  const tasks = safeLoad('plannerData', []);

  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;

  document.getElementById('dashboard-notes-count').textContent = notes.length;
  document.getElementById('dashboard-habits-count').textContent = habits.length;
  document.getElementById('dashboard-planner-pending-count').textContent = pendingTasks;
  document.getElementById('dashboard-planner-completed-count').textContent = completedTasks;

  document.getElementById('dashboard-quick-status').textContent =
    `Notes: ${notes.length}, Habits: ${habits.length}, Pending tasks: ${pendingTasks}, Completed tasks: ${completedTasks}`;
}

document.addEventListener('DOMContentLoaded', renderDashboard);
