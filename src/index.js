// Importando biblioteca.
import React from "react";
// Importando ReactDOM
import ReactDOM from "react-dom/client";
// Importando o componente principal.
import App from "./App";
// Importando BrowserRouter
import { BrowserRouter } from "react-router-dom";
// Importando o estilo específico.
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
