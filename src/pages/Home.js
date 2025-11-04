import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import {
  FaTint,
  FaDog,
  FaUtensils,
  FaFaucet,
  FaLightbulb,
  FaTemperatureLow,
  FaPaw,
  FaSeedling,
} from "react-icons/fa";

const cards = [
  {
    title: "Irrigação",
    icon: <FaTint className="icon" />,
    route: "/dashboard/irrigacao",
  },
  {
    title: "Animais",
    icon: <FaPaw className="icon" />,
  },
  {
    title: "Comedouros",
    icon: <FaSeedling className="icon" />,
  },
  {
    title: "Reservatórios",
    icon: <FaFaucet className="icon" />,
  },
  {
    title: "Luzes",
    icon: <FaLightbulb className="icon" />,
  },
  {
    title: "Temperatura",
    icon: <FaTemperatureLow className="icon" />,
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleCardClick = (title) => {
    if (title === "Irrigação") {
      navigate("/dashboard/irrigacao");
    }

    if (title === "Animais") {
      navigate("/dashboard/animais");
    }

    if (title === "Comedouros") {
      navigate("/dashboard/comedouros");
    }

    if (title === "Reservatórios") {
      navigate("/dashboard/reservatorio");
    }
  };
  return (
    <div className="container">
      <h2>Visão Geral</h2>
      <div className="cards">
        {cards.map((card, index) => (
          <div
            className="card"
            key={index}
            onClick={() => handleCardClick(card.title)}
            style={{ cursor: "pointer" }}
          >
            {card.icon}
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
