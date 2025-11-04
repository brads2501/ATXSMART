import React, { useState } from "react";
import "./Comedouros.css";

export default function Comedouros() {
  const [comedouros, setComedouros] = useState([
    {
      tipo: "Galinheiro",
      capacidade: "10",
      setor: "Área 1",
    },
    {
      tipo: "Pocilga",
      capacidade: "5",
      setor: "Área 2",
    },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [novoComedouro, setNovoComedouro] = useState({
    tipo: "",
    capacidade: "",
    setor: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNovoComedouro({ ...novoComedouro, [name]: value });
  };

  const adicionarComedouro = () => {
    if (!novoComedouro.tipo) {
      alert("Preencha o tipo do comedouro!");
      return;
    }
    setComedouros([...comedouros, novoComedouro]);
    setNovoComedouro({ tipo: "", capacidade: "", setor: "" });
    setMostrarFormulario(false);
  };

  const excluirComedouro = (index) => {
    const novaLista = comedouros.filter((_, i) => i !== index);
    setComedouros(novaLista);
  };

  const alternarStatus = (index) => {
    const novaLista = comedouros.map((c, i) =>
      i === index ? { ...c, ligado: !c.ligado } : c
    );
    setComedouros(novaLista);
  };

  return (
    <div className="comedouros-container">
      <h2>Gestão de Comedouros</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? "Cancelar" : "Adicionar Comedouro"}
      </button>

      {mostrarFormulario && (
        <div className="formulario-comedouro">
          <input
            type="text"
            name="tipo"
            placeholder="Tipo (Ex: Galinheiro)"
            value={novoComedouro.tipo}
            onChange={handleChange}
          />
          <input
            type="text"
            name="capacidade"
            placeholder="Capacidade (Ex: 20)"
            value={novoComedouro.capacidade}
            onChange={handleChange}
          />
          <input
            type="text"
            name="setor"
            placeholder="Setor"
            value={novoComedouro.setor}
            onChange={handleChange}
          />
          <button onClick={adicionarComedouro}>Salvar</button>
        </div>
      )}

      <div className="lista-comedouros">
        {comedouros.map((c, index) => (
          <div key={index} className="comedouro-card">
            <h3>{c.tipo}</h3>
            <p>Capacidade: {c.capacidade}</p>
            <p>Setor: {c.setor}</p>
            <p>Status: {c.ligado ? "Ligado" : "Desligado"}</p>
            <button
              className="botao-status"
              onClick={() => alternarStatus(index)}
            >
              {c.ligado ? "Desligar" : "Ligar"}
            </button>

            <button onClick={() => excluirComedouro(index)} className="excluir">
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
