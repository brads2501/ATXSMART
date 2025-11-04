import { useNavigate } from "react-router-dom";

// Importando biblioteca
import React, { useState } from "react";
//Importando arquivo que contém o estilo específico
import "./Login.css";
// Importando imagem da logo.
import logo from "../assets/logo.png";

// Defenindo o componente funcional Login
const Login = () => {
  const navigate = useNavigate();

  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!cpf || !senha) {
      alert("Por favor, preencha CPF e senha.");
      return;
    }

    if (cpf === "1234567890" && senha === "1234") {
      navigate("/Dashboard");
    } else {
      alert("CPF ou senha incorretos!");
      return;
    }
  };

  return (
    // Container principal do login
    <div className="login-container">
      {/*Caixa que contém os elementos centrais.*/}
      <div className="login-box">
        {/* Logo do projeto*/}
        <img src={logo} alt="Logo ATX|SMART" className="logo" />
        {/* Título principal*/}
        <h1>ATX|SMART</h1>
        {/* Subtítulo do projeto*/}
        <p className="subtitle">
          Tecnologia que conecta, automatiza e transforma seu agro.
        </p>
        {/*Campo de entrada para CPF e senha do usuário*/}
        <input
          type="text"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          className="input"
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="input"
        />
        {/*Botão de envio para login*/}
        <button onClick={handleLogin}>Entrar</button>
        {/*Link de ações adicionais*/}
        <div className="links">
          {/*Link para recuperar a senha*/}
          <a href="#">Esqueci a senha</a>
          {/* Separador*/}
          <span> | </span>
          {/*Link para criar uma nova conta*/}
          <a href="#">Criar conta</a>
        </div>
      </div>
    </div>
  );
};
// Exporta o documento para ser usado em outras partes do projeto.
export default Login;
