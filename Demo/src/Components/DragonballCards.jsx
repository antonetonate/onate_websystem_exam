import React from "react";
import "./DragonballCards.css";

function DragonballCards({ dragonballData }) {
  return (
    <div className="cards-container">
      {dragonballData?.map((character) => (
        <div className="card" key={character.id ?? character.name}>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>{character.ki}</p>
        </div>
      ))}
    </div>
  );
}

export default DragonballCards;