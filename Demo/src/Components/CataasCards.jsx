import React from "react";
import "./CataasCards.css";

function CataasCards({ cataasData, baseUrl = "https://cataas.com" }) {
  return (
    <div className="cataas-cards-container">
      {cataasData?.map((cat, index) => {
        const catId = cat.id || cat._id;
        const imageSrc = catId
          ? `${baseUrl}/cat/${catId}`
          : `${baseUrl}/cat`;
        const primaryTag =
          Array.isArray(cat.tags) && cat.tags.length > 0 ? cat.tags[0] : "Cat";
        const tagsText =
          Array.isArray(cat.tags) && cat.tags.length > 0
            ? cat.tags.join(", ")
            : "No tags";

        return (
          <div className="cataas-card" key={catId || index}>
            <img src={imageSrc} alt={primaryTag} />
            <h2>{primaryTag}</h2>
            <p>{tagsText}</p>
          </div>
        );
      })}
    </div>
  );
}

export default CataasCards;