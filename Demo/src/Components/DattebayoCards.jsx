
import "./DattebayoCards.css";

function DattebayoCards({ dattebayoData }) {
  return (
    <div className="dattebayo-cards-container">
      {dattebayoData?.map((character) => {
        const imageSrc = Array.isArray(character.images)
          ? character.images.find(
              (img) => typeof img === "string" && img.trim()
            )
          : character.image || "";

        // Use local image for Jiraiya
        const finalImageSrc =
          character.name?.toLowerCase() === "jiraiya"
            ? "/images/jiraiya.png"
            : imageSrc;

        const infoText =
          character.personal?.clan ||
          character.rank?.ninjaRank?.["Part I"] ||
          character.jutsu?.[0] ||
          "Shinobi";

        return (
          <div
            className="dattebayo-card"
            key={character.id ?? character.name}
          >
            <div className="character-image">
              <img
                src={finalImageSrc}
                alt={character.name}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const placeholder =
                    e.currentTarget.parentElement.querySelector(
                      ".image-placeholder"
                    );

                  if (placeholder) {
                    placeholder.style.display = "flex";
                  }
                }}
              />

              <div
                className="image-placeholder"
                style={{
                  display: "none"
                }}
              >
                No Image Available
              </div>
            </div>

            <h2>{character.name}</h2>
            <p>{infoText}</p>
          </div>
        );
      })}
    </div>
  );
}

export default DattebayoCards;
