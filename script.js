const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

let tarefas = [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
};

function carregarTarefas() {
    const dados = localStorage.getItem("tarefas");

    if (dados) {
        tarefas = JSON.parse(dados);
    }
};

function renderizarTarefas() {
  taskList.innerHTML = "";

  for (let i = 0; i < tarefas.length; i++) {
    const tarefa = tarefas[i];

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;

    const span = document.createElement("span");
    span.textContent = tarefa.texto;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    if (tarefa.concluida) {
      li.classList.add("completed");
    }

    checkbox.addEventListener("change", function () {
      tarefa.concluida = checkbox.checked;
      salvarTarefas()
      renderizarTarefas()
    });

    deleteButton.addEventListener("click", function () {
      tarefas.splice(i, 1);
      salvarTarefas();
      renderizarTarefas();
    });

    taskList.appendChild(li);
  };
};

addTaskButton.addEventListener("click", function () {
  const taskText = taskInput.value;

  if (taskText === "") {
    return;
  }

  tarefas.push({
    texto: taskText,
    concluida: false
  });

  salvarTarefas();
  renderizarTarefas();

  taskInput.value = "";
});

carregarTarefas();
renderizarTarefas();
