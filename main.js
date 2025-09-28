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
  }

  if (savedCounter) {
    IDcounter = parseInt(savedCounter);
  }

  createNote(data);
}

window.addEventListener("DOMContentLoaded", loadFromStorage);

// add note
function addNote(text) {
  if (!text.trim()) return false;
  const newNote = {
    id: ++IDcounter,
    text: text,
    status: "note-pending",
    createdAt: Date.now(),
    createdAtString: new Date().toLocaleString()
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
    note_div.dataset.id = note.id;

    const note_content = document.createElement("p");
    note_content.textContent = note.text;

    const check_btn = document.createElement("button");
    check_btn.classList.add("checkbtn");

    const timestamp = document.createElement("span");
    timestamp.textContent = note.createdAtString;

    const actions_div = document.createElement("div");
    actions_div.classList.add("actions");

    const delete_btn = document.createElement("i");
    delete_btn.classList.add("fi", "fi-sr-cross-circle", "deletebtn");


    actions_div.append(check_btn, delete_btn);

    note_div.appendChild(note_content);
    note_div.appendChild(actions_div);
    note_div.appendChild(timestamp);
    notesContainer.appendChild(note_div);
  });
  updateNoteCount();

  if (data.length == 0) {
    sort.style.display = "none";
  } else {
    sort.style.display = "flex";
  }
}

// toggle status
notesContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("checkbtn")) {
    const checkBtn = event.target;
    const actions = checkBtn.parentElement;
    const noteDiv = actions.parentElement;
    const id = parseInt(noteDiv.dataset.id);
    const note = data.find((n) => n.id === id);

    if (note) {
      note.status = note.status === "note-pending" ? "note-done" : "note-pending";
      saveToStorage();
    }

    createNote(data);
  }
});
// delete note
notesContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("deletebtn")) {
    const deleteBtn = event.target;
    const actions = deleteBtn.parentElement;
    const noteDiv = actions.parentElement;

    const id = parseInt(noteDiv.dataset.id);
    const index = data.findIndex((n) => n.id === id);

    if (index !== -1) {
      data.splice(index, 1);
      saveToStorage();
      createNote(data);
    }
  }
})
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

// sort
const sort = document.querySelector(".sort");
const sortBtn = document.querySelector(".sortBtn");
const sortChoices = document.querySelector(".sortChoices");


sortBtn.addEventListener("click", () => {
  sortChoices.classList.toggle("active");
  sortBtn.classList.toggle("clicked");
})

//sort A-Z
const sortBtnAZ = document.querySelector("#A-Z");

sortBtnAZ.addEventListener("click", () => {
  setActive(sortBtnAZ);
  const sorted = [...data].sort((a, b) =>
    a.text.localeCompare(b.text)
  );
  createNote(sorted);
});

//sort Z-A
const sortBtnZA = document.querySelector("#Z-A");

sortBtnZA.addEventListener("click", () => {
  setActive(sortBtnZA);
  const sorted = [...data].sort((a, b) =>
    b.text.localeCompare(a.text)
  );
  createNote(sorted);
});

//sort newest
const sortBtnNewest = document.querySelector("#newest");

sortBtnNewest.addEventListener("click", () => {
  setActive(sortBtnNewest);
  const sorted = [...data].sort((a, b) => b.createdAt - a.createdAt);
  createNote(sorted);
})

//sort oldest
const sortBtnOldest = document.querySelector("#oldest");

sortBtnOldest.addEventListener("click", () => {
  setActive(sortBtnOldest);
  const sorted = [...data].sort((a, b) => a.createdAt - b.createdAt);
  createNote(sorted);
})

//active sort
const sortBtns = [sortBtnAZ, sortBtnZA, sortBtnNewest, sortBtnOldest];
function setActive(activeBtn) {
  sortBtns.forEach((btn) => btn.classList.remove("clicked"))
  activeBtn.classList.add("clicked")
}

// filters
document.querySelector(".btn-gray").addEventListener("click", () => createNote(data));
document.querySelector(".btn-green").addEventListener("click", () => {
  createNote(data.filter((note) => note.status === "note-done"));
});
document.querySelector(".btn-yellow").addEventListener("click", () => {
  createNote(data.filter((note) => note.status === "note-pending"));
});
