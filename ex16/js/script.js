const STORAGE_KEY = "cse122_ex16_todos";

const DEFAULT_TODOS = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false }
];

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const remainingCount = document.getElementById("remaining-count");
const inputError = document.getElementById("input-error");

const loadTodos = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TODOS.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to default tasks when storage is unavailable
  }
  return DEFAULT_TODOS.map((item) => ({ ...item }));
};

const saveTodos = (items) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
};

let todos = loadTodos();
let nextId = todos.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1;

const showError = (message) => {
  inputError.textContent = message;
  inputError.hidden = false;
  todoInput.setAttribute("aria-invalid", "true");
};

const clearError = () => {
  inputError.textContent = "";
  inputError.hidden = true;
  todoInput.removeAttribute("aria-invalid");
};

const updateCounter = () => {
  const pendingCount = todos.filter((item) => !item.done).length;
  remainingCount.textContent = `Còn ${pendingCount} việc chưa hoàn thành`;
};

const syncAndRender = () => {
  saveTodos(todos);
  renderTodos();
};

const toggleTodo = (id) => {
  todos = todos.map((item) =>
    item.id === id ? { ...item, done: !item.done } : item
  );
  syncAndRender();
};

const deleteTodo = (id) => {
  todos = todos.filter((item) => item.id !== id);
  syncAndRender();
};

const createTodoItemElement = (item) => {
  const li = document.createElement("li");
  li.dataset.id = String(item.id);
  if (item.done) {
    li.classList.add("done");
  }

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "task-toggle";
  toggleBtn.setAttribute("aria-pressed", String(item.done));
  toggleBtn.setAttribute(
    "aria-label",
    `${item.done ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu hoàn thành"}: ${item.title}`
  );

  const checkBox = document.createElement("span");
  checkBox.className = "o-kiem";
  checkBox.setAttribute("aria-hidden", "true");
  checkBox.textContent = "✓";

  const titleSpan = document.createElement("span");
  titleSpan.className = "ten-viec";
  titleSpan.textContent = item.title;

  toggleBtn.append(checkBox, titleSpan);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "nut-xoa";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá công việc: ${item.title}`);

  li.addEventListener("click", (event) => {
    if (event.target.closest(".nut-xoa")) {
      return;
    }
    toggleTodo(item.id);
  });

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    deleteTodo(item.id);
  });

  li.append(toggleBtn, deleteBtn);
  return li;
};

const renderTodos = () => {
  todoList.replaceChildren(...todos.map(createTodoItemElement));
  updateCounter();
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = todoInput.value.trim();

  if (!title) {
    showError("Vui lòng nhập tên công việc trước khi thêm.");
    todoInput.focus();
    return;
  }

  clearError();
  todos.push({ id: nextId, title, done: false });
  nextId += 1;
  todoInput.value = "";
  syncAndRender();
  todoInput.focus();
});

todoInput.addEventListener("input", () => {
  if (!inputError.hidden) {
    clearError();
  }
});

todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    todoInput.value = "";
    clearError();
  }
});

renderTodos();
