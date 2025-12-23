// To‑Do List App (Vanilla JS + localStorage)

const STORAGE_KEY = "todoApp.tasks.v1";

const form = document.getElementById("todoForm");
const input = document.getElementById("taskInput");
const listEl = document.getElementById("list");
const errorEl = document.getElementById("error");
const countEl = document.getElementById("count");

const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const filterButtons = Array.from(document.querySelectorAll(".chip"));

let tasks = loadTasks();
let filter = "all"; // all | active | completed

render();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const text = input.value.trim();
  if (!text) {
    errorEl.textContent = "Task cannot be empty.";
    return;
  }

  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    text,
    completed: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });

  saveTasks(tasks);
  input.value = "";
  render();
});

clearCompletedBtn.addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter(t => !t.completed);
  if (tasks.length !== before) saveTasks(tasks);
  render();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    render();
  });
});

function render() {
  const visible = getFilteredTasks(tasks, filter);

  listEl.innerHTML = "";
  for (const task of visible) {
    listEl.appendChild(renderItem(task));
  }

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  countEl.textContent = `${total} total • ${completed} completed • ${total - completed} active`;
}

function renderItem(task) {
  const li = document.createElement("li");
  li.className = "item" + (task.completed ? " completed" : "");
  li.dataset.id = task.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "check";
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => toggleCompleted(task.id, checkbox.checked));

  const titleWrap = document.createElement("div");
  titleWrap.className = "title";

  const textSpan = document.createElement("span");
  textSpan.className = "task-text";
  textSpan.textContent = task.text;

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = "Double‑click to edit";

  // Bonus UX: double click text to edit
  textSpan.addEventListener("dblclick", () => startInlineEdit(li, task));

  titleWrap.appendChild(textSpan);
  titleWrap.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "icon-btn";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => startInlineEdit(li, task));

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "icon-btn danger";
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => deleteTask(task.id));

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  li.appendChild(checkbox);
  li.appendChild(titleWrap);
  li.appendChild(actions);
  return li;
}

function startInlineEdit(li, task) {
  // Prevent multiple editors
  if (li.querySelector("input[type='text']")) return;

  const titleWrap = li.querySelector(".title");
  const oldTextEl = li.querySelector(".task-text");
  const metaEl = li.querySelector(".meta");
  if (!titleWrap || !oldTextEl) return;

  const editor = document.createElement("input");
  editor.type = "text";
  editor.value = task.text;
  editor.maxLength = 200;
  editor.style.padding = "10px 12px";

  metaEl.textContent = "Enter = Save • Esc = Cancel";

  // Replace display text with input
  titleWrap.replaceChild(editor, oldTextEl);
  editor.focus();
  editor.select();

  const finish = (mode) => {
    const newText = editor.value.trim();

    if (mode === "save") {
      if (!newText) {
        metaEl.textContent = "Task cannot be empty.";
        metaEl.style.color = "var(--danger)";
        return;
      }
      updateText(task.id, newText);
    }

    // Restore view
    metaEl.style.color = "";
    metaEl.textContent = "Double‑click to edit";

    const restored = document.createElement("span");
    restored.className = "task-text";
    restored.textContent = mode === "save" ? newText : task.text;
    restored.addEventListener("dblclick", () => startInlineEdit(li, getTaskById(task.id)));

    titleWrap.replaceChild(restored, editor);
    render(); // ensure filter + completed style stays correct
  };

  editor.addEventListener("keydown", (e) => {
    if (e.key === "Enter") finish("save");
    if (e.key === "Escape") finish("cancel");
  });

  editor.addEventListener("blur", () => finish("save"));
}

function toggleCompleted(id, completed) {
  const t = getTaskById(id);
  if (!t) return;
  t.completed = completed;
  t.updatedAt = Date.now();
  saveTasks(tasks);
  render();
}

function updateText(id, text) {
  const t = getTaskById(id);
  if (!t) return;
  t.text = text;
  t.updatedAt = Date.now();
  saveTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
  render();
}

function getTaskById(id) {
  return tasks.find(t => t.id === id);
}

function getFilteredTasks(allTasks, filterMode) {
  if (filterMode === "active") return allTasks.filter(t => !t.completed);
  if (filterMode === "completed") return allTasks.filter(t => t.completed);
  return allTasks;
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
