// data
const data = [];

const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const addNoteForm = document.querySelector(".form");

console.log(showFormBtn);

// show form
showFormBtn.addEventListener("click", () => {
  console.log("clicked");
  overlay.classList.add("showOverlay");
  addNoteForm.style.bottom = "0%";
});

// hide form

function hideForm() {
  overlay.classList.remove("showOverlay");
  addNoteForm.style.bottom = "-100%";
}
overlay.onclick = hideForm;

function addNote(text) {
  if (!text.trim()) return false;
  const newNote = {
    text: text,
    status: "note-pending",
    createdAt: new Date().toISOString(),
  };
  data.push(newNote);
  return true;
}

const addNoteBtn = document.querySelector("#addNoteBtn");
const textarea = document.querySelector("textarea");

addNoteBtn.addEventListener("click", () => {
  const text = textarea.value;
  const result = addNote(text);
  if (result) {
    createNote(data);
    hideForm();
    textarea.value = "";
  }
});
const notesContainer = document.querySelector(".notes-container");
let all_notes = [];
function createNote(notes) {
  notesContainer.innerHTML = "";
  notes.forEach((note) => {
    const note_div = document.createElement("div");
    const note_content = document.createElement("p");
    const check_btn = document.createElement("button");
    const timestamp = document.createElement("span");
    note_div.classList.add("note", note.status);
    check_btn.classList.add("checkbtn");
    note_content.textContent = note.text;
    timestamp.textContent = note.createdAt;
    note_div.appendChild(note_content);
    note_div.appendChild(check_btn);
    note_div.appendChild(timestamp);
    notesContainer.appendChild(note_div);
  });
  updateNoteCount();
}

notesContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("checkbtn")) {
    const noteDiv = event.target.parentElement;
    const text = noteDiv.querySelector("p").textContent;

    const note = data.find((n) => n.text == text)
    if(note){
      note.status = note.status == "note-pending" ? "note-done" : "note-pending";
    }
    noteDiv.classList.toggle("note-pending");
    noteDiv.classList.toggle("note-done");
    updateNoteCount();
  }
});

function updateNoteCount() {
  const all_notes = document.querySelectorAll(".notes-container > .note");
  const pending_notes = document.querySelectorAll(".notes-container > .note-pending");
  const done_notes = document.querySelectorAll(".notes-container > .note-done");
  const allCount = document.querySelector(".btn-gray span:first-child");
  const pendingCount = document.querySelector(".btn-yellow span:first-child");
  const doneCount = document.querySelector(".btn-green span:first-child");
  allCount.textContent = all_notes.length;
  pendingCount.textContent = pending_notes.length;
  doneCount.textContent = done_notes.length;
}

const searchInput = document.querySelector(".search_input");

searchInput.addEventListener("input", searchResult);

function searchResult(){
  const inputValue = searchInput.value.toLowerCase();
  const resultSearch = data.filter((note) => {
    return note.text.toLowerCase().includes(inputValue);
  });
  createNote(resultSearch)
}
const filterAllBtn = document.querySelector(".btn-gray");
const filterDoneBtn = document.querySelector(".btn-green");
const filterPendingBtn = document.querySelector(".btn-yellow");

filterAllBtn.addEventListener("click", () => {
  createNote(data);
})
filterDoneBtn.addEventListener("click", () => {
  let doneNote;
  if(inputActive){
    doneNote = data.filter((note)=>note.status == "note-done" && note.text.toLowerCase().includes(inputValue))
  }else{
    doneNote = data.filter((note => note.status == "note-done"));
  }
  createNote(doneNote);
})
filterPendingBtn.addEventListener("click", () => {
  let PendingNote;
  if(inputActive){
    PendingNote = data.filter((note)=>note.status == "note-pending" && note.text.toLowerCase().includes(inputValue))
  }else{
    PendingNote = data.filter((note => note.status == "note-pending"));
  }
  createNote(PendingNote);
})
let inputActive = false;
searchInput.addEventListener("focus",() => {
  inputActive = true;
})
searchInput.addEventListener("blur",() => {
  inputActive = false;
})
