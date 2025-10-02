const input = document.getElementById("note-input");
const addBtn = document.getElementById("add-btn");
const noteList = document.getElementById("note-list");

let notes = [];

function addNote() {
  const newNote = input.value;
  if (newNote === "") return;

  notes.push(newNote);
  input.value = "";
  renderNotes();
}

function renderNotes() {
  noteList.innerHTML = "";

  for (let i = 0; i < notes.length; i++) {
    const li = document.createElement("li");
    li.textContent = notes[i];

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Sil";
    deleteBtn.addEventListener("click", function() {
      deleteNote(i);
    });

    li.appendChild(deleteBtn);
    noteList.appendChild(li);
  }
}

function deleteNote(index) {
  notes.splice(index, 1);
  renderNotes();
}

addBtn.addEventListener("click", addNote);
