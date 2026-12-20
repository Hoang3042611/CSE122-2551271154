const DEFAULT_TODOS = [
  { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, title: "Làm bài tập CSS Grid", done: false },
  { id: 3, title: "Quay video OBS nộp bài", done: false }
];

const todoList = document.getElementById("todo-list");
const remainingCount = document.getElementById("remaining-count");

let todos = DEFAULT_TODOS.map((item) => ({ ...item }));

const updateCounter = () => {
  const pendingCount = todos.filter((item) => !item.done).length;
  remainingCount.textContent = `Còn ${pendingCount} việc chưa hoàn thành`;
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

  li.append(toggleBtn, deleteBtn);
  return li;
};

const renderTodos = () => {
  todoList.replaceChildren(...todos.map(createTodoItemElement));
  updateCounter();
};

renderTodos();
