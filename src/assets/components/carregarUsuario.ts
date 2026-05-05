export async function carregarUsuarios() {

  const response = await fetch("http://localhost:8080/usuarios");
  const lista = await response.json();

  const tabela = document.getElementById("tabelaUsuarios") as HTMLTableElement;
  tabela.innerHTML = "";

  for (const user of lista) {
    const linha = tabela.insertRow();

    linha.insertCell(0).innerText = user.nome;
    linha.insertCell(1).innerText = user.telefone;
    linha.insertCell(2).innerText = user.dataNascimento;
    linha.insertCell(3).innerText = user.nomePai;
    linha.insertCell(4).innerText = user.nomeMae;
    linha.insertCell(5).innerText = user.estado;
    linha.insertCell(6).innerText = user.cidade;
    linha.insertCell(7).innerText = user.bairro;
    linha.insertCell(8).innerText = user.rua;

    const acoes = linha.insertCell(9);

    acoes.innerHTML = `
      <button onclick="editar(${user.id})">
      <img src="/edit.png" width="20">
      </button>

      <button onclick="excluir(${user.id})">
      <img src="/remove.png" width="20">
      </button>
    `;
  }
}