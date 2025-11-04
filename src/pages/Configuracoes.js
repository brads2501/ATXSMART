import "./Configuracoes.css";

function Configuracoes() {
  return (
    <div className="config-container">
      <h2>Configurações do Sistema</h2>

      <section>
        <h3>Geral</h3>
        <label>Nome do Sistema</label>
        <input type="text" value="ATX|SMART" />

        <label>Idioma</label>
        <select>
          <option>Português</option>
          <option>Inglês</option>
        </select>

        <label>Fuso Horário</label>
        <select>
          <option>GMT-3 (Brasília)</option>
        </select>
      </section>

      <section>
        <h3>Dispositivos</h3>

        <label>Irrigação Automática</label>
        <select>
          <option>Ativada</option>
          <option>Desativada</option>
        </select>
      </section>

      <section>
        <h3>Notificações</h3>
        <label>E-mail de Alerta</label>
        <input type="email" placeholder="usuario@exemplo.com" />
      </section>

      <section>
        <h3>Conta</h3>
        <label>Nome</label>
        <input type="text" value="Bruna Landim" />
        <label>Senha</label>
        <input type="password" placeholder="****" />
      </section>
    </div>
  );
}

export default Configuracoes;
