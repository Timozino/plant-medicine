import ConfidenceBar from "./ConfidenceBar";

function PlantCard({ plant, index, onClick }) {
  const isBest = index === 0;

  return (
    <div
      className={`plant-card${isBest ? " best-match" : ""}`}
      onClick={onClick}
    >
      {isBest && (
        <span className="best-badge">
          Best match
        </span>
      )}

      <div className="card-header">
        <ConfidenceBar score={plant.score} />

        <div className="card-sci-name">
          {plant.scientificName}
        </div>

        <div className="card-common-name">
          {plant.commonNames?.[0] || "—"}
        </div>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="meta-pill">
            Family: {plant.family}
          </span>

          <span className="meta-pill">
            Genus: {plant.genus}
          </span>
        </div>

        <p className="card-desc">
          {plant.description}
        </p>
      </div>
    </div>
  );
}

export default PlantCard;