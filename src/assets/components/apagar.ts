import { carregarUsuarios } from "./carregarUsuario";

export async function excluir(id: number) {

  if (!confirm("Deseja excluir?")) return;

  await fetch(`http://localhost:8080/usuarios/${id}`, {
    method: "DELETE"
  });

  carregarUsuarios();
}