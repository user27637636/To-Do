
// ToDoの追加・完了・削除
// 保存先は、このブラウザ内のlocalStorageです。
const STORAGE_KEY = 'class-todo-items-v1';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');

let todos = loadTodos();
render();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: crypto.randomUUID(), text, completed: false });
  input.value = '';
  saveAndRender();
  input.focus();
});

function loadTodos() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  render();
}

function render() {
  list.replaceChildren();

  for (const todo of todos) {
    const item = document.createElement('li');
    item.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = Boolean(todo.completed);
    check.setAttribute('aria-label', todo.text + 'を完了にする');
    check.addEventListener('change', () => {
      todo.completed = check.checked;
      saveAndRender();
    });

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.setAttribute('aria-label', todo.text + 'を削除');
    deleteButton.title = '削除';

    // ごみ箱アイコン
    deleteButton.innerHTML = `
      <svg viewBox="0 0 24 24"
           xmlns="http://www.w3.org/2000/svg"
           aria-hidden="true">
        <path d="M3 6h18
                 M8 6V4h8v2
                 M19 6l-1 14H6L5 6
                 M10 11v6
                 M14 11v6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"/>
      </svg>
    `;

    deleteButton.addEventListener('click', () => {
      todos = todos.filter(item => item.id !== todo.id);
      saveAndRender();
    });

    item.append(check, text, deleteButton);
    list.append(item);
  }

  emptyMessage.hidden = todos.length > 0;
}
