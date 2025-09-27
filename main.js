// data
const data = [];
let IDcounter = 0;

const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const addNoteForm = document.querySelector(".form");

function hideForm() {
  overlay.classList.remove("showOverlay");
  addNoteForm.style.bottom = "-100%";
}

showFormBtn.addEventListener("click", () => {
  overlay.classList.add("showOverlay");
  addNoteForm.style.bottom = "0%";
});
overlay.onclick = hideForm;

// save & load
function saveToStorage() {
  localStorage.setItem("data", JSON.stringify(data));
  localStorage.setItem("counter", IDcounter);
}

function loadFromStorage() {
  const savedNotes = localStorage.getItem("data");
  const savedCounter = localStorage.getItem("counter");
  if (savedNotes) {
    const parsed = JSON.parse(savedNotes);
    data.push(...parsed);
    createNote(data);
  }
  if (savedCounter) {
    IDcounter = parseInt(savedCounter);
  }
}
window.addEventListener("DOMContentLoaded", loadFromStorage);

// add note
function addNote(text) {
  if (!text.trim()) return false;
  const newNote = {
    id: ++IDcounter,
    text: text,
    status: "note-pending",
    createdAt: new Date().toISOString(),
  };
  data.push(newNote);
  saveToStorage();
  return true;
}

const addNoteBtn = document.querySelector("#addNoteBtn");
const textarea = document.querySelector("textarea");

addNoteBtn.addEventListener("click", () => {
  if (addNote(textarea.value)) {
    createNote(data);
    hideForm();
    textarea.value = "";
  }
});

// create notes
const notesContainer = document.querySelector(".notes-container");

function createNote(notes) {
  notesContainer.innerHTML = "";
  notes.forEach((note) => {
    const note_div = document.createElement("div");
    note_div.classList.add("note", note.status);
    note_div.dataset.id = note.id; // store ID in DOM

    const note_content = document.createElement("p");
    note_content.textContent = note.text;

    const check_btn = document.createElement("button");
    check_btn.classList.add("checkbtn");

    const timestamp = document.createElement("span");
    timestamp.textContent = note.createdAt;

    note_div.appendChild(note_content);
    note_div.appendChild(check_btn);
    note_div.appendChild(timestamp);
    notesContainer.appendChild(note_div);
  });
  updateNoteCount();
}

// toggle status
notesContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("checkbtn")) {
    const noteDiv = event.target.parentElement;
    const id = parseInt(noteDiv.dataset.id); 
    const note = data.find((n) => n.id === id);

    if (note) {
      note.status = note.status === "note-pending" ? "note-done" : "note-pending";
      saveToStorage();
    }

    noteDiv.classList.toggle("note-pending");
    noteDiv.classList.toggle("note-done");
    updateNoteCount();
  }
});

// counts
function updateNoteCount() {
  const all_notes = document.querySelectorAll(".notes-container > .note");
  const pending_notes = document.querySelectorAll(".notes-container > .note-pending");
  const done_notes = document.querySelectorAll(".notes-container > .note-done");

  document.querySelector(".btn-gray span:first-child").textContent = all_notes.length;
  document.querySelector(".btn-yellow span:first-child").textContent = pending_notes.length;
  document.querySelector(".btn-green span:first-child").textContent = done_notes.length;
}

// search
const searchInput = document.querySelector(".search_input");
searchInput.addEventListener("input", () => {
  const inputValue = searchInput.value.trim().toLowerCase();
  const pattern = new RegExp("^" + inputValue, "i");
  const resultSearch = data.filter((note) => pattern.test(note.text));
  createNote(resultSearch);
});

// filters
document.querySelector(".btn-gray").addEventListener("click", () => createNote(data));
document.querySelector(".btn-green").addEventListener("click", () => {
  createNote(data.filter((note) => note.status === "note-done"));
});
document.querySelector(".btn-yellow").addEventListener("click", () => {
  createNote(data.filter((note) => note.status === "note-pending"));
});
