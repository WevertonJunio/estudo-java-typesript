/* import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png' */
import { useState, useEffect} from 'react'
import './App.css'
import { carregarUsuarios } from './assets/components/carregarUsuario';
import { cadastrousuario } from './assets/pages/CadastroUsuarioPage';
import { initEndereco } from './assets/components/funcaoEndereco';
import { limparpage } from './assets/components/limparfun';
import { save } from './assets/components/save';
import { excluir } from './assets/components/apagar';
import { editar } from './assets/components/editar';
import { NovoFormulario } from './assets/pages/NovoFormulario';

function App() {  
  const [pagina, setPagina] = useState("home")
  useEffect(() => {
  if (pagina === "cadastro") {
    
    
    initEndereco()

    ;(window as any).voltar = () => {
      setPagina("home")
    }
       (window as any).editar = editar
       ;(window as any).excluir = excluir
       ;(window as any).save = save

       carregarUsuarios()
    
    const botao = document.getElementById("limpar")

    botao?.addEventListener("click", () => {
      limparpage()
    })}

    }, [pagina]);

    if (pagina === "cadastronovo") {
    return (
      <NovoFormulario setPagina={setPagina} />
    );
    }

    if (pagina === "cadastro") {
    return (
      <div dangerouslySetInnerHTML={{ __html: cadastrousuario() }} />
    );
    }

return (
    <section id="base">
      <header className="titulo">
        <h2 id='til'>Cadastro de Usuario</h2>
        <p>Pagina de cadastro</p>
        <img  id="formLogo" src="/form.png" width="28" height="36"/>
      </header>

      <main id="iniciarcad">
        <h2>Faça Aqui</h2>
        
        <button id="comecar" onClick={() => setPagina("cadastro")}>
          Começar
        </button>
        <button id="novoFormulario" onClick={() => setPagina("cadastronovo")}>
          Novo Formulário
        </button>
      </main>
      <aside>
        <p>Este formulário é apenas um teste criado para fins de desenvolvimento.
          Aqui você pode preencher com qualquer dado fictício.  
          Nenhuma informação inserida aqui será salva em banco de dados real 
          ou utilizada para qualquer finalidade. 
          O objetivo é apenas testar o funcionamento dos campos
          Sinta-se livre para experimentar, errar e preencher quantas vezes quiser!</p>
      </aside>
    </section>
  )

}

export default App