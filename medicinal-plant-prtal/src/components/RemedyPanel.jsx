import { useState } from "react";

function RemedyPanel({ remedy }) {
  const [tab, setTab] = useState("uses");

  const evidenceClass = {
    Traditional: "evidence-traditional",
    Preclinical: "evidence-preclinical",
    Clinical: "evidence-clinical",
  }[remedy.evidenceLevel] || "evidence-traditional";

  return (
    <div className="remedy-wrap">

      {/* Remedy Header */}
      <div className="remedy-hero">
        <div className="remedy-hero-main">

          <div className="remedy-eyebrow">
            Herbal remedy information
          </div>

          <div className="remedy-plant-name">
            {remedy.scientificName}
          </div>

          <div className="remedy-family">
            {remedy.family} · {remedy.localName}
          </div>

        </div>

        <span className={`evidence-badge ${evidenceClass}`}>
          {remedy.evidenceLevel}
        </span>
      </div>

      {/* Tabs */}
      <div className="remedy-tabs">

        {[
          {
            key: "uses",
            label: "Medicinal uses",
          },
          {
            key: "prep",
            label: "Preparation",
          },
          {
            key: "safety",
            label: "Safety",
          },
          {
            key: "refs",
            label: "References",
          },
        ].map((t) => (
          <button
            key={t.key}
            className={`remedy-tab${
              tab === t.key ? " active" : ""
            }`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}

      </div>

      {/* Tab Content */}
      <div className="remedy-content">

        {/* MEDICINAL USES */}
        {tab === "uses" && (
          <div>

            <div className="uses-list">

              {remedy.medicinalUses.map((use, i) => (
                <div
                  key={i}
                  className="use-item"
                >
                  <div className="use-dot" />

                  <span className="use-text">
                    {use}
                  </span>
                </div>
              ))}

            </div>

            <div style={{ marginTop: 20 }}>

              <div className="remedy-grid">

                <div className="remedy-card">

                  <div className="remedy-card-label">
                    Parts used
                  </div>

                  <div className="remedy-card-value">
                    {remedy.partsUsed}
                  </div>

                </div>

                <div className="remedy-card">

                  <div className="remedy-card-label">
                    Common name
                  </div>

                  <div className="remedy-card-value">
                    {remedy.commonName}
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}

        {/* PREPARATION */}
        {tab === "prep" && (
          <div>

            <div
              className="remedy-card"
              style={{ marginBottom: 16 }}
            >
              <div className="remedy-card-label">
                Preparation method
              </div>

              <div className="remedy-card-value">
                {remedy.preparationMethod}
              </div>
            </div>

            <div className="remedy-card">

              <div className="remedy-card-label">
                Dosage
              </div>

              <div className="remedy-card-value">
                {remedy.dosage}
              </div>

            </div>

          </div>
        )}

        {/* SAFETY */}
        {tab === "safety" && (
          <div>

            <div className="warning-box">

              <span className="warning-icon">
                ⚠️
              </span>

              <div>

                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "0.88rem",
                    marginBottom: 6,
                    color: "#c0392b",
                  }}
                >
                  Contraindications & safety
                </div>

                <div className="warning-text">
                  {remedy.contraindications}
                </div>

              </div>

            </div>

            <div
              className="remedy-card"
              style={{ marginTop: 16 }}
            >

              <div className="remedy-card-label">
                Evidence level
              </div>

              <div className="remedy-card-value">

                <strong>
                  {remedy.evidenceLevel}
                </strong>{" "}

                — This information is for educational
                purposes only. Consult a qualified
                healthcare practitioner before using
                any herbal remedy.

              </div>

            </div>

          </div>
        )}

        {/* REFERENCES */}
        {tab === "refs" && (
          <div className="refs-list">

            {remedy.references.map((ref, i) => (
              <div
                key={i}
                className="ref-item"
              >
                {ref}
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default RemedyPanel;