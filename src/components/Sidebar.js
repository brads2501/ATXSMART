// Importando biblioteca
import React from "react";
/* Importando o componente Link do react-router-dom para navegação entre
páginas sem recarregar a página.*/
import { Link } from "react-router-dom";
// Importando o arquivo com estilo específico.
import "./Sidebar.css";

// Define e exporta o componente funcional Sidebar.
export default function Sidebar() {
  return (
    // Container principal da barra lateral.
    <div className="sidebar">
      {/*Logo do sistema no topo da barra lateral. */}
      <div className="logo">ATX|SMART</div>
      {/*Lista com links de navegação. */}
      <ul className="menu">
        {/*Link para página inicial do dashboard. */}
        <li>
          <Link to="/dashboard/inicio">Início</Link>
        </li>
        {/*Link para a página de configurações. */}
        <li>
          <Link to="/dashboard/configuracoes">Configurações</Link>
        </li>
        {/*Link para a página de relatórios. */}
        <li>
          <Link to="/dashboard/relatorios">Relatórios</Link>
        </li>

        {/*Link para sair e voltar à tela inicial. */}
        <li>
          <Link to="/">Sair</Link>
        </li>
      </ul>
    </div>
  );
}
