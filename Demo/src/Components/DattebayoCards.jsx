import React from "react";
import "./DattebayoCards.css";

function DattebayoCards({ dattebayoData }) {
  return (
    <div className="cards-container">
      {dattebayoData?.map((character) => {
        const infoText =
          character.personal?.clan ||
          character.rank?.ninjaRank?.["Part I"] ||
          character.jutsu?.[0] ||
          "Shinobi";

        return (
          <div className="card" key={character.id ?? character.name}>
            <img src={character.image} alt={character.name} />
            <h2>{character.name}</h2>
            <p>{infoText}</p>
          </div>
        );
      })}
    </div>
  );
}

export default DattebayoCards;