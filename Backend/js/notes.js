const NOTES_KEY = 'notesData';

function loadNotes() {
  return window.loadData ? window.loadData(NOTES_KEY, []) : [];
}

function saveNotes(notes) {
  if (window.saveData) {
    window.saveData(NOTES_KEY, notes);
  } else {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  }).format(date);
}

function createNoteElement(note, index) {
  const noteItem = document.createElement('div');
  noteItem.className = 'note-item';

  const noteCheckbox = document.createElement('input');
  noteCheckbox.type = 'checkbox';
  noteCheckbox.checked = note.completed || false;
  noteCheckbox.className = 'note-checkbox';

  const noteText = document.createElement('div');
  noteText.className = 'note-text';
  if (note.completed) {
    noteText.classList.add('completed');
  }

  const title = document.createElement('h3');
  title.textContent = note.text;

  const dateEntry = document.createElement('p');
  dateEntry.textContent = `Added: ${note.date}`;

  noteText.append(title, dateEntry);

  noteCheckbox.addEventListener('change', () => {
    notes[index].completed = noteCheckbox.checked;
    saveNotes(notes);
    renderNotes();
  });

  const noteActions = document.createElement('div');
  noteActions.className = 'note-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'action-btn edit-btn';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => {
    const newText = prompt('Edit note text:', note.text);
    if (newText != null && newText.trim() !== '') {
      notes[index].text = newText.trim();
      saveNotes(notes);
      renderNotes();
    }
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'action-btn delete-btn';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    if (confirm('Delete this note?')) {
      notes.splice(index, 1);
      saveNotes(notes);
      renderNotes();
    }
  });

  noteActions.append(editBtn, deleteBtn);
  noteItem.append(noteCheckbox, noteText, noteActions);

  return noteItem;
}

let notes = [];

function renderNotes() {
  const notesList = document.querySelector('.notes-list');
  notesList.innerHTML = '';
  if (notes.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No notes yet. Add one above.';
    notesList.append(empty);
    return;
  }

  notes.forEach((note, index) => {
    notesList.append(createNoteElement(note, index));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  notes = loadNotes();
  renderNotes();

  const textarea = document.querySelector('textarea');
  const saveBtn = document.querySelector('.notes-input-row button');
  const clearBtn = document.querySelector('.my-notes-header .danger');

  saveBtn.addEventListener('click', () => {
    const text = textarea.value.trim();
    if (!text) {
      alert('Please enter some text for the note.');
      return;
    }

    notes.unshift({
      text,
      date: formatDate(new Date()),
      completed: false
    });

    saveNotes(notes);
    textarea.value = '';
    renderNotes();
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('Clear all notes?')) {
      notes = [];
      saveNotes(notes);
      renderNotes();
    }
  });
});