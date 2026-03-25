function getData(key) {
  return window.loadData ? window.loadData(key, []) : [];
}

function renderProgress() {
  const summary = document.getElementById('progress-summary');
  summary.innerHTML = '';

  const notes = getData('notesData');
  const habits = getData('habitsData');
  const tasks = getData('plannerData');

  const totalHabits = habits.length;
  const doneHabits = habits.filter(h => h.completed).length;
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(t => t.completed).length;

  const cards = [
    { title: 'Notes total', value: notes.length },
    { title: 'Habits completed', value: `${doneHabits}/${totalHabits}` },
    { title: 'Tasks completed', value: `${doneTasks}/${totalTasks}` },
  ];

  cards.forEach(item => {
    const card = document.createElement('div');
    card.className = 'note-item';
    card.innerHTML = `<div class="note-text"><h3>${item.title}</h3><p>${item.value}</p></div>`;
    summary.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', renderProgress);
