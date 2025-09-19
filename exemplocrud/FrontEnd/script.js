const API_URL = "http://localhost:8080/clientes";



document.addEventListener("DOMContentLoaded", () => {
  carregarClientes();

  document.getElementById("formCliente").addEventListener("submit", salvarCliente);
});

// Função para listar clientes
async function carregarClientes() {
  const response = await fetch(API_URL);
  const clientes = await response.json();

  const tabela = document.getElementById("tabelaClientes");
  tabela.innerHTML = "";

  clientes.forEach(cliente => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${cliente.id}</td>
      <td>${cliente.nome}</td>
      <td>${cliente.email}</td>
      <td>
        <button onclick="editarCliente(${cliente.id}, '${cliente.nome}', '${cliente.email}')">Editar</button>
        <button onclick="deletarCliente(${cliente.id})">Excluir</button>
      </td>
    `;

    tabela.appendChild(tr);
  });
}

// Função para salvar (POST ou PUT)
async function salvarCliente(event) {
  event.preventDefault();

  const id = document.getElementById("clienteId").value;
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const cliente = { nome, email };

  if (id) {
    // PUT
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    });
  } else {
    // POST
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    });
  }

  document.getElementById("formCliente").reset();
  carregarClientes();
}

// Função para editar cliente
function editarCliente(id, nome, email) {
  document.getElementById("clienteId").value = id;
  document.getElementById("nome").value = nome;
  document.getElementById("email").value = email;
}

// Função para deletar cliente
async function deletarCliente(id) {
  if (confirm("Deseja excluir este cliente?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    carregarClientes();
  }
}

/*

TELA LOGIN
*/
// Exemplo de login
async function fazerLogin(email, senha) {
    const response = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ email, senha })
    });

    const mensagem = await response.text();
    alert(mensagem);

    // Depois você pode buscar o nome logado
    const usuarioResp = await fetch("http://localhost:8080/login/usuario");
    const usuario = await usuarioResp.text();
    document.getElementById("nomeUsuario").innerText = usuario;
}
