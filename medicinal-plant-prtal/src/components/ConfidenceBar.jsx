function ConfidenceBar({ score }) {
  const pct = Math.round(score * 100);

  return (
    <div className="card-confidence">
      <div className="confidence-bar-bg">
        <div
          className="confidence-bar"
          style={{ width: `${pct}%` }}
        />
      </div>

      <span className="confidence-pct">
        {pct}%
      </span>
    </div>
  );
}

export default ConfidenceBar;