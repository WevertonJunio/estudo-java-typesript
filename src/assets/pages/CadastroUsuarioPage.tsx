import '../styles/CadastroUsuarioPage.css'
   
   export function cadastrousuario() {
      return `
         <section class="form-box">
            <div class="grupo">
            <h2>Cadastro de Usuário</h2>  

            <table class="tabel">
            <tr>
               <td>Nome:</td>
               <td><input type="text" id="nome" placeholder="Inserir nome" maxlength="80" required></td>
            </tr>
            <tr>
               <td>Data de Nascimento</td>
               <td><input type="date" id="DatadeNascimento" required></td>
            </tr>
            
            <tr>
               <td>Telefone:</td>
               <td><input type="tel" id="Telefone" placeholder="Inserir Telefone" required></td>
            </tr>

            <tr>
               <td>Nome do Pai:</td>
               <td><input type="text" id="nomepai" placeholder="Inserir Nome do Pai" maxlength="80" required></td>
            </tr>
            <tr>
               <td>Nome da Mãe</td>
               <td><input type="text" id="nomemae" placeholder="Inserir Nome da Mãe" maxlength="80" required></td>
            </tr>
            </div>
            <div class="grupo">
            <tr>
               <td>Endereço</td>
            </tr>
            <tr>
               <td><label>Estado:</label></td>
               <td><select id="uf" required></select></td>
            </tr>
            <tr>
               <td><label>Cidade:</label></td>
               <td><select id="cidade" required></select></td>
            </tr>
            <tr>   
               <td>Bairro:</td>
               <td><input type="text" id="bar" placeholder="Inserir Bairro" maxlength="50" required></td>
            </tr>
            <tr>   
               <td>Rua:</td>
               <td><input type="text" id="rua" placeholder="Inserir Rua" maxlength="50" required></td>
            </tr>
            <tr>
            <td><button class="btn" id="voltar" onclick="voltar()">Voltar</button></td>
            <td><button class="btn" id="limpar">Limpar</button></td>
            <td><button class="btn" id="salvar" onclick="save()">Salvar</button></td>
            </tr>
            </div>
            </table>
            </section>

            <div>
            <h2>Preenchidos</h2>
            </div>

            <table id="tabela">
  <thead>
    <tr>
      <th>Nome</th>
      <th>Telefone</th>
      <th>Data</th>
      <th>Pai</th>
      <th>Mãe</th>
      <th>Estado</th>
      <th>Cidade</th>
      <th>Bairro</th>
      <th>Rua</th>
      <th>Ações</th>
    </tr>
  </thead>

  <tbody id="tabelaUsuarios"></tbody>
</table>
      `;
   }
   