import { useState } from "react";
import { type Usuario, criarUsuario, podeAvancar, salvarUsuario } from "../components/inicializacaoNovo"
import '../styles/NovoFormulario.css'
import { initEndereco } from "../components/funcaoEndereco";

type Props = {
  setPagina: (pagina: string) => void;
}
  const nomeAbas = ["Dados", "Endereço", "Família"];

export function NovoFormulario({ setPagina }: Props) {
  const { ufs, cidades, configurarEventoUF } = initEndereco();
  const [aba, setAba] = useState(0);
  const [usuario, setUsuario] = useState<Usuario>(criarUsuario());

  const onChange = (campo: keyof Usuario, valor: string) =>
    setUsuario(prev => ({ ...prev, [campo]: valor }));

  const avancar = () => {
    if (aba < 2) {
      setAba(aba + 1);
      return;
    }
    salvarUsuario(usuario);
  };
  return (
    <>
     <section>
      <header className="titulo">
        <h2 id='til'>Seção de cadastro</h2>
        <p>avançe as paginas para salvar</p>
      </header>
      <div id="abas" style={{ display: "flex", gap: "4px", width: "500px", margin: "50px auto 0", }}>
        {nomeAbas.map((nome, i) => (
          <button onClick={() => setAba(i)}
            key={i}
            style={{
              padding: "5px 10px",
              borderRadius: "4px 4px 0 0",
              background: aba === i ? "rgb(105, 105, 105)" : "#c0c8d8",
              color: aba === i ? "#fff" : "#333",
            }}
          >
            {nome}
          </button>
        ))}
      </div>

      <div id="tab">
        {aba === 0 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <input className="input"
              placeholder="Nome"
              value={usuario.nome}
              onChange={e => onChange("nome", e.target.value)}
              maxLength={80} required
            />
            <input className="input"
              type="date"
              value={usuario.dataNascimento}
              onChange={e => onChange("dataNascimento", e.target.value)}
              required
            />
            <input className="input"
             placeholder="Telefone"
             value={usuario.telefone}
             onChange={e => onChange("telefone", e.target.value)}
             required
             />
          </div>
        )}

       {aba === 1 && (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
   <select
  value={usuario.estado}
  onChange={e => {
    onChange("estado", e.target.value);
    configurarEventoUF(e.target.value);
  }}
  required
>
  {ufs.map(uf => <option key={uf} value={uf}>{uf}</option>)}
</select>

    <select
      value={usuario.cidade}
      onChange={e => onChange("cidade", e.target.value)}
      required
    >
      {cidades.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
    <input className="input"
    placeholder="Bairro"
    value={usuario.bairro}
    onChange={e => onChange("bairro", e.target.value)}
    required
    />
    <input className="input"
    placeholder="Rua"
    value={usuario.rua}
    onChange={e => onChange("rua", e.target.value)}
    required
    />

  </div>
      )}

        {aba === 2 && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <input className="input"
              placeholder="Nome do pai"
              value={usuario.nomePai}
              onChange={e => onChange("nomePai", e.target.value)}
              required
            />
            <input className="input"
              placeholder="Nome da mãe"
              value={usuario.nomeMae}
              onChange={e => onChange("nomeMae", e.target.value)}
              required
            />
          </div>
        )}

        <div>
          {aba > 0
            ? <button className="btn2" onClick={() => setAba(aba - 1)}>Voltar</button>
            : <button className="btn2" onClick={() => setPagina("home")}>Cancelar</button>
          }
          <button className="btn2" onClick={avancar} disabled={!podeAvancar(aba, usuario)}>
            {aba === 2 ? "Salvar" : "Avançar"}
          </button>
        </div>
      </div>
      <aside id="aside_novo">
        <p>Este é um aside para teste e não há nenhum dado ou informação,
          apenas para preencher texto.
        </p>
      </aside>
      </section>
    </>
  );
}