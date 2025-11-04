import React, { useState } from "react";
import "./Animais.css";

export default function Animais() {
  const [animais, setAnimais] = useState([
    {
      nome: "Boi 1",
      especie: "Bovino",
      idade: "2 anos",
      setor: "Pasto A",
    },
    {
      nome: "Galinha 1",
      especie: "Ave",
      idade: "6 meses",
      setor: "Galinheiro",
    },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [novoAnimal, setNovoAnimal] = useState({
    nome: "",
    especie: "",
    idade: "",
    setor: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNovoAnimal({ ...novoAnimal, [name]: value });
  };

  const adicionarAnimal = () => {
    if (!novoAnimal.nome || !novoAnimal.especie) {
      alert("Preencha o nome e a espécie!");
      return;
    }
    setAnimais([...animais, novoAnimal]);
    setNovoAnimal({ nome: "", especie: "", idade: "", setor: "" });
    setMostrarFormulario(false);
  };

  const excluirAnimal = (index) => {
    const novaLista = animais.filter((_, i) => i !== index);
    setAnimais(novaLista);
  };

  return (
    <div className="animais-container">
      <h2>Gestão de Animais</h2>

      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? "Cancelar" : "Adicionar Animal"}
      </button>

      {mostrarFormulario && (
        <div className="formulario-animal">
          <input
            type="text"
            name="nome"
            placeholder="Nome do animal"
            value={novoAnimal.nome}
            onChange={handleChange}
          />
          <input
            type="text"
            name="especie"
            placeholder="Espécie (Ex: Bovino)"
            value={novoAnimal.especie}
            onChange={handleChange}
          />
          <input
            type="text"
            name="idade"
            placeholder="Idade"
            value={novoAnimal.idade}
            onChange={handleChange}
          />
          <input
            type="text"
            name="setor"
            placeholder="Setor (Ex: Pasto A)"
            value={novoAnimal.setor}
            onChange={handleChange}
          />
          <button onClick={adicionarAnimal}>Salvar</button>
        </div>
      )}

      <div className="lista-animais">
        {animais.map((animal, index) => (
          <div key={index} className="animal-card">
            <h3>{animal.nome}</h3>
            <p>Espécie: {animal.especie}</p>
            <p>Idade: {animal.idade}</p>
            <p>Setor: {animal.setor}</p>
            <button onClick={() => excluirAnimal(index)} className="excluir">
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
