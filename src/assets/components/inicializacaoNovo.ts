export interface Usuario {
  nome: string;
  dataNascimento: string;
  telefone: string;
  estado: string;
  cidade: string;
  bairro: string;
  rua: string;
  nomePai: string;
  nomeMae: string;
}

export function criarUsuario(): Usuario {
  return { nome: "", dataNascimento: "", telefone: "",  estado: "", cidade: "", bairro: "", 
    rua: "", nomePai: "", nomeMae: "" };
}

export function podeAvancar(aba: number, usuario: Usuario): boolean {
  if (aba === 0) return !!(usuario.nome.trim() && usuario.dataNascimento);
  if (aba === 1) return !!(usuario.estado.trim() && usuario.cidade.trim());
  return true;
}

export function salvarUsuario(usuario: Usuario): Promise<void> {
  const body = {
    nome: usuario.nome,
    dataNascimento: usuario.dataNascimento,
    telefone: usuario.telefone,
    endereco: {
      estado: usuario.estado,
      cidade: usuario.cidade,
      bairro: usuario.bairro,
      rua: usuario.rua,
    },
    familiar: {
      nomePai: usuario.nomePai,
      nomeMae: usuario.nomeMae,
    },
  };

  return fetch("http://localhost:8080/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
    .then(r => r.json())
    .then(() => alert("Salvo com sucesso"));
}