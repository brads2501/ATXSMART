import React, { useState } from "react";
import "./Irrigacao.css";

export default function Irrigacao() {
  const [setores, setSetores] = useState([
    { nome: "Pasto A", ligado: false },
    { nome: "Horta", ligado: true },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [novoSetor, setNovoSetor] = useState({ nome: "" });

  const handleChange = (e) => {
    setNovoSetor({ ...novoSetor, nome: e.target.value });
  };

  const adicionarSetor = () => {
    if (!novoSetor.nome.trim()) {
      alert("Informe o nome do setor");
      return;
    }
    setSetores([...setores, { nome: novoSetor.nome, ligado: false }]);
    setNovoSetor({ nome: "" });
    setMostrarFormulario(false);
  };

  const alternarStatus = (index) => {
    const atualizado = setores.map((s, i) =>
      i === index ? { ...s, ligado: !s.ligado } : s
    );
    setSetores(atualizado);
  };

  const excluirSetor = (index) => {
    const novaLista = setores.filter((_, i) => i !== index);
    setSetores(novaLista);
  };

  return (
    <div className="irrigacao-container">
      <h2>Gestão de Irrigação</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? "Cancelar" : "Adicionar Irrigação"}
      </button>

      {mostrarFormulario && (
        <div className="formulario-irrigacao">
          <input
            type="text"
            name="nome"
            placeholder="Nome do setor (Ex: Pasto A)"
            value={novoSetor.nome}
            onChange={handleChange}
          />
          <button onClick={adicionarSetor}>Salvar</button>
        </div>
      )}

      <div className="lista-irrigacao">
        {setores.map((setor, index) => (
          <div
            key={index}
            className={`setor-card ${setor.ligado ? "ligado" : "desligado"}`}
          >
            <h3>{setor.nome}</h3>
            <p>Status: {setor.ligado ? "Ligado" : "Desligado"}</p>
            <button onClick={() => alternarStatus(index)}>
              {setor.ligado ? "Desligar" : "Ligar"}
            </button>
            <button className="excluir" onClick={() => excluirSetor(index)}>
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
