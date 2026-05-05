import { setEditandoId } from "./estado";

export async function editar(id: number) {

  const response = await fetch("http://localhost:8080/usuarios");
  const lista = await response.json();

  const user = lista.find((u: any) => u.id === id);

  (document.getElementById("nome") as HTMLInputElement).value = user.nome;
  (document.getElementById("DatadeNascimento") as HTMLInputElement).value = user.dataNascimento;
  (document.getElementById("Telefone") as HTMLInputElement).value = user.telefone;
  (document.getElementById("nomepai") as HTMLInputElement).value = user.nomePai;
  (document.getElementById("nomemae") as HTMLInputElement).value = user.nomeMae;
  (document.getElementById("uf") as HTMLSelectElement).value = user.estado;
  // Cidade aguarda para responder
  (document.getElementById("uf") as HTMLSelectElement)
  .dispatchEvent(new Event("change"));

  setTimeout(() => {
  (document.getElementById("cidade") as HTMLSelectElement).value = user.cidade;
  }, 200);
  //...//
  (document.getElementById("bar") as HTMLInputElement).value = user.bairro;
  (document.getElementById("rua") as HTMLInputElement).value = user.rua;

  setEditandoId(id);
}