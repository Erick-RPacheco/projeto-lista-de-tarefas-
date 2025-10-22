const input = document.getElementById("tarefaInput");
const botaoAdd = document.getElementById("botaoAdd");
const listaTarefas = document.getElementById("listaTarefas");

let tarefas = [];

window.addEventListener("load", () => {
  const tarefasSalvas = localStorage.getItem("tarefas");
  if (tarefasSalvas) {
    tarefas = JSON.parse(tarefasSalvas);
    tarefas.forEach((texto) => criarLi(texto));
  }
});

function adicionarTarefa() {
  const texto = input.value.trim();
  if (texto === "") return;

  if (tarefas.includes(texto)) {
    alert("Tarefa já adicionada");
    input.value = "";
    return;
  }

  tarefas.push(texto);

  salvarTarefas();
  criarLi(texto);
  input.value = "";
}


function criarLi(texto){

  const li = document.createElement("li");
  li.textContent = texto;
  
  const botaoDeletar = document.createElement("button");
  botaoDeletar.textContent = "X";
  botaoDeletar.classList.add("btn-Del");
  
  botaoDeletar.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    tarefas = tarefas.filter((tarefa) => tarefa !== texto);
    salvarTarefas();
  });
  
  li.appendChild(botaoDeletar);
  listaTarefas.appendChild(li);
 
  input.value = "";
}

function salvarTarefas(){
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

botaoAdd.addEventListener("click", adicionarTarefa);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    adicionarTarefa();
  }
});
