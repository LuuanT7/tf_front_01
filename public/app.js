// Lista inicial de tarefas como objetos { text, isChecked }
const todos = [
  { text: "Estudar HTML", isChecked: false },
  { text: "Praticar JavaScript", isChecked: true },
  { text: "Revisar exercícios da aula", isChecked: false },
];

const listWrapper = document.getElementById("list-wrapper");
const addBtn = document.getElementById("add-btn");
const input = document.getElementById("todo-input");

function createTodoItem(todo, index) {
  const li = document.createElement("li");
  li.className = "todo-item";
  if (todo.isChecked) li.classList.add("done");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-check";
  checkbox.checked = !!todo.isChecked;
  checkbox.ariaLabel = `Marcar ${todo.text} como concluída`;

  const label = document.createElement("span");
  label.className = "todo-text";
  label.textContent = todo.text;

  const delBtn = document.createElement("button");
  delBtn.className = "delete-btn";
  delBtn.textContent = "Deletar";
  delBtn.ariaLabel = `Deletar tarefa: ${todo.text}`;

  // Listeners
  checkbox.addEventListener("change", () => {
    todos[index].isChecked = checkbox.checked;
    li.classList.toggle("done", checkbox.checked);
  });

  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    renderList();
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(delBtn);
  //✅ Listener para seleção do input o item (TF02)
  li.addEventListener("click", (event) => {
    // Garante que o clique sempre atinja o <li>, mesmo se clicar em span ou checkbox
    const allItems = document.querySelectorAll(".todo-item");
    allItems.forEach(item => item.classList.remove("selected"));
    li.classList.add("selected");
  });
  return li;
}


// Renderizar <ul> e seus <li>
function renderList() {
  listWrapper.innerHTML = "";
  const ul = document.createElement("ul");
  ul.className = "todo-list";

  todos.forEach((todo, index) => {
    const li = createTodoItem(todo, index);
    ul.appendChild(li);
  });

  listWrapper.appendChild(ul);
}

// Adicionar nova tarefa
addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;
  todos.push({ text: value, isChecked: false });
  input.value = "";
  renderList();
});

// Permite adicionar com Enter
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addBtn.click();
});


// Render inicial
renderList();
