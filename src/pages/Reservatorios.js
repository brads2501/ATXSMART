import React, { useState } from "react";
import "./Reservatorio.css";

export default function Reservatorio() {
  const [reservatorios, setReservatorios] = useState([
    { nome: "Caixa Principal", status: "cheio" },
    { nome: "Tanque Secundário", status: "vazio" },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [novoReservatorio, setNovoReservatorio] = useState({
    nome: "",
    status: "vazio",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNovoReservatorio({ ...novoReservatorio, [name]: value });
  };

  const adicionarReservatorio = () => {
    if (!novoReservatorio.nome) {
      alert("Informe o nome do reservatório");
      return;
    }
    setReservatorios([...reservatorios, novoReservatorio]);
    setNovoReservatorio({ nome: "", status: "vazio" });
    setMostrarFormulario(false);
  };

  const excluirReservatorio = (index) => {
    const novaLista = reservatorios.filter((_, i) => i !== index);
    setReservatorios(novaLista);
  };

  const alternarStatus = (index) => {
    const novaLista = [...reservatorios];
    novaLista[index].status =
      novaLista[index].status === "cheio" ? "vazio" : "cheio";
    setReservatorios(novaLista);
  };

  return (
    <div className="reservatorio-container">
      <h2>Gestão de Reservatórios</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? "Cancelar" : "Adicionar Reservatório"}
      </button>

      {mostrarFormulario && (
        <div className="formulario-reservatorio">
          <input
            type="text"
            name="nome"
            placeholder="Nome do reservatório"
            value={novoReservatorio.nome}
            onChange={handleChange}
          />
          <button onClick={adicionarReservatorio}>Salvar</button>
        </div>
      )}

      <div className="lista-reservatorios">
        {reservatorios.map((item, index) => (
          <div
            key={index}
            className={`reservatorio-card ${
              item.status === "cheio" ? "cheio" : "vazio"
            }`}
          >
            <h3>{item.nome}</h3>
            <p>Status: {item.status}</p>
            <button onClick={() => alternarStatus(index)}>
              {item.status === "cheio" ? "Esvaziar" : "Encher"}
            </button>
            <button
              onClick={() => excluirReservatorio(index)}
              className="excluir"
            >
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
