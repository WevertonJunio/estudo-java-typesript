import { carregarUsuarios } from "./carregarUsuario";
import { editandoId, setEditandoId } from "./estado";

export async function save() {

  let url = "http://localhost:8080/usuarios";
  let metodo: "POST" | "PUT" = "POST";

  if (editandoId !== null) {
    url += `/${editandoId}`;
    metodo = "PUT";
  }

  const nome = (document.getElementById("nome") as HTMLInputElement).value;
  const dataNasc = (document.getElementById("DatadeNascimento") as HTMLInputElement).value;
  const tel = (document.getElementById("Telefone") as HTMLInputElement).value;
  const nomep = (document.getElementById("nomepai") as HTMLInputElement).value;
  const nomem = (document.getElementById("nomemae") as HTMLInputElement).value;
  const bar = (document.getElementById("bar") as HTMLInputElement).value;
  const rua = (document.getElementById("rua") as HTMLInputElement).value;
  const uf = (document.getElementById("uf") as HTMLSelectElement).value;
  const cid = (document.getElementById("cidade") as HTMLSelectElement).value;

  const inputs = document.querySelectorAll("input, select");

  for (const campo of inputs) {
    const el = campo as HTMLInputElement;

    if (!el.checkValidity()) {
      el.classList.add("erro");
      el.reportValidity();
      return;
    } else {
      el.classList.remove("erro");
    }
  }

  const hoje = new Date();
  const nascimento = new Date(dataNasc);

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const mes = hoje.getMonth() - nascimento.getMonth();

  if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }

  if (idade < 18) {
    alert("Apenas maiores de 18 anos podem continuar");
    return;
  }

  const usuario = {
    nome,
    dataNascimento: dataNasc,
    telefone: tel,
    nomePai: nomep,
    nomeMae: nomem,
    estado: uf,
    cidade: cid,
    bairro: bar,
    rua
  };

  await fetch(url, {
    method: metodo,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(usuario)
  });

  alert("Salvo com sucesso");

  setEditandoId(null);
  carregarUsuarios();
}