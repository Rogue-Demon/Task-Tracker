const HABITS_KEY = 'habitsData';

function getHabits() {
  return window.loadData ? window.loadData(HABITS_KEY, []) : [];
}

function saveHabits(habits) {
  if (window.saveData) {
    window.saveData(HABITS_KEY, habits);
  } else {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  }
}

function renderHabits() {
  const habitsContainer = document.getElementById('habits-list');
  habitsContainer.innerHTML = '';

  const habits = getHabits();
  if (!habits.length) {
    habitsContainer.innerHTML = '<p>No habits added yet.</p>';
    return;
  }

  habits.forEach((habit, index) => {
    const noteItem = document.createElement('div');
    noteItem.className = 'note-item';

    const noteCheckbox = document.createElement('input');
    noteCheckbox.type = 'checkbox';
    noteCheckbox.checked = habit.completed || false;
    noteCheckbox.className = 'note-checkbox';

    const noteText = document.createElement('div');
    noteText.className = 'note-text';
    if (habit.completed) noteText.classList.add('completed');
    noteText.innerHTML = `<h3>${habit.label}</h3><p>${habit.completed ? 'Done' : 'Not done'}</p>`;

    noteCheckbox.addEventListener('change', () => {
      habits[index].completed = noteCheckbox.checked;
      saveHabits(habits);
      renderHabits();
    });

    const actions = document.createElement('div');
    actions.className = 'note-actions';

    const toggle = document.createElement('button');
    toggle.className = 'action-btn edit-btn';
    toggle.textContent = habit.completed ? 'Undo' : 'Complete';
    toggle.addEventListener('click', () => {
      habits[index].completed = !habits[index].completed;
      saveHabits(habits);
      renderHabits();
    });

    const del = document.createElement('button');
    del.className = 'action-btn delete-btn';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      habits.splice(index, 1);
      saveHabits(habits);
      renderHabits();
    });

    actions.append(toggle, del);
    noteItem.append(noteCheckbox, noteText, actions);

    habitsContainer.appendChild(noteItem);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('habit-input');
  const button = document.getElementById('habit-add-btn');

  button.addEventListener('click', () => {
    const value = input.value.trim();
    if (!value) {
      alert('Enter a habit');
      return;
    }
    const habits = getHabits();
    habits.push({ label: value, completed: false });
    saveHabits(habits);
    input.value = '';
    renderHabits();
  });

  renderHabits();
});