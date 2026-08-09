import {
  useState,
  useRef,
  useCallback,
} from "react";

import "./styles/plantmed.css";

import PlantCard from "./components/PlantCard";
import RemedyPanel from "./components/RemedyPanel";

import { getRandomMock } from "./data/mockResults";

export default function App() {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [selectedPlant, setSelectedPlant] =
    useState(null);

  const resultsRef = useRef(null);

  /* =========================
     FILE HANDLING
  ========================= */

  const handleFile = useCallback((f) => {
    if (
      !f ||
      !f.type.startsWith("image/")
    ) {
      setError(
        "Please upload an image file (JPG, PNG, or WEBP)."
      );

      return;
    }

    setError(null);
    setResults(null);
    setSelectedPlant(null);

    setFile(f);

    const url = URL.createObjectURL(f);

    setPreview(url);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();

      setDragOver(false);

      const f =
        e.dataTransfer.files[0];

      if (f) {
        handleFile(f);
      }
    },
    [handleFile]
  );

  const handleInputChange =
    useCallback(
      (e) => {
        const f =
          e.target.files[0];

        if (f) {
          handleFile(f);
        }
      },
      [handleFile]
    );

  /* =========================
     IDENTIFICATION
  ========================= */

  const handleIdentify =
    async () => {
      if (!file) return;

      setLoading(true);

      setError(null);

      setResults(null);

      setSelectedPlant(null);

      try {
        /*
          Simulate API delay.

          Later, this will be replaced
          with your real PlantNet API.
        */

        await new Promise(
          (resolve) =>
            setTimeout(resolve, 2200)
        );

        const data =
          getRandomMock();

        setResults(data);

        setSelectedPlant(
          data.species[0]
        );

        setTimeout(() => {
          resultsRef.current?.scrollIntoView(
            {
              behavior: "smooth",
              block: "start",
            }
          );
        }, 100);
      } catch (err) {
        setError(
          "Unable to connect to the identification service. Please check your connection and try again."
        );
      } finally {
        setLoading(false);
      }
    };

  /* =========================
     RESET
  ========================= */

  const handleReset = () => {
    setPreview(null);

    setFile(null);

    setResults(null);

    setSelectedPlant(null);

    setError(null);
  };

  return (
    <>
      {/* =========================
          NAVIGATION
      ========================= */}

      <nav className="nav">

        <a
          className="nav-brand"
          href="#"
        >
          <div className="nav-brand-leaf">
            🌿
          </div>

          PlantMed
        </a>

        <ul className="nav-links">

          <li>
            <a href="#">
              About
            </a>
          </li>

          <li>
            <a href="#">
              Browse plants
            </a>
          </li>

          <li>
            <a href="#">
              Research
            </a>
          </li>

          <li>
            <a
              href="#"
              className="nav-cta"
            >
              Get started
            </a>
          </li>

        </ul>

      </nav>

      {/* =========================
          HERO
      ========================= */}

      <section className="hero">

        {/* Background SVG leaf */}

        <svg
          className="hero-bg-leaf"
          viewBox="0 0 200 200"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="
              M100 10
              C140 10, 190 50, 190 100
              C190 150, 140 190, 100 190
              C60 190, 10 150, 10 100
              C10 50, 60 10, 100 10Z
            "
          />

          <path
            d="M100 10 Q130 60 100 190"
            stroke="white"
            strokeWidth="4"
            fill="none"
          />

          <path
            d="M100 60 Q130 80 150 100"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />

          <path
            d="M100 80 Q70 95 50 120"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />

          <path
            d="M100 110 Q135 120 160 140"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        <div className="hero-eyebrow">
          PlantNet API · West African Flora · Herbal Medicine
        </div>

        <h1 className="hero-title">
          Identify any{" "}
          <em>medicinal plant</em>,
          <br />
          unlock its healing knowledge
        </h1>

        <p className="hero-sub">
          Upload a photo of any plant leaf,
          flower, or fruit. Our AI identifies
          the species and delivers validated
          herbal remedy information from West
          African botanical research.
        </p>

        {/* =========================
            UPLOAD
        ========================= */}

        {!preview && !loading && (
          <div
            className={`upload-zone${
              dragOver
                ? " drag-over"
                : ""
            }`}
            onDragOver={(e) => {
              e.preventDefault();

              setDragOver(true);
            }}
            onDragLeave={() =>
              setDragOver(false)
            }
            onDrop={handleDrop}
          >

            <input
              type="file"
              accept="image/*"
              onChange={
                handleInputChange
              }
            />

            <div className="upload-icon">
              🌿
            </div>

            <div className="upload-title">
              Drop a plant photo here
            </div>

            <div className="upload-hint">
              Works best with clear photos
              of leaves, flowers, or fruits.
              <br />
              Drag & drop or click to browse
              your device.
            </div>

            <div className="upload-tags">

              <span className="upload-tag">
                Leaves
              </span>

              <span className="upload-tag">
                Flowers
              </span>

              <span className="upload-tag">
                Fruits
              </span>

              <span className="upload-tag">
                Bark
              </span>

            </div>

          </div>
        )}

        {/* =========================
            ERROR
        ========================= */}

        {error && (
          <div className="error-box">

            <span>
              ⚠️
            </span>

            <span>
              {error}
            </span>

          </div>
        )}

        {/* =========================
            IMAGE PREVIEW
        ========================= */}

        {preview &&
          !loading &&
          !results && (
            <div className="preview-wrap">

              <img
                src={preview}
                alt="Plant preview"
                className="preview-img"
              />

              <div className="preview-actions">

                <button
                  className="btn btn-primary"
                  onClick={
                    handleIdentify
                  }
                >
                  🔍 Identify this plant
                </button>

                <button
                  className="btn btn-ghost"
                  onClick={handleReset}
                >
                  ✕ Remove
                </button>

              </div>

            </div>
          )}

        {/* =========================
            LOADING
        ========================= */}

        {loading && (
          <div className="loading-wrap">

            <div className="spinner" />

            <div className="loading-text">

              Analysing your plant image
              with PlantNet AI…
              <br />

              <span
                style={{
                  opacity: 0.6,
                  fontSize: "0.8rem",
                }}
              >
                Querying herbal remedy
                database
              </span>

            </div>

          </div>
        )}

        {/* =========================
            SCROLL CUE
        ========================= */}

        {!preview &&
          !loading && (
            <div className="scroll-cue">

              <div className="scroll-cue-text">
                Explore
              </div>

              <div className="scroll-cue-line" />

            </div>
          )}

      </section>

      {/* =========================
          RESULTS
      ========================= */}

      {results && (
        <section
          className="results-section"
          ref={resultsRef}
        >

          <div className="section-label">
            Identification results
          </div>

          <h2 className="section-title">
            {results.species.length}{" "}
            species identified
          </h2>

          <div className="results-grid">

            {results.species.map(
              (plant, i) => (
                <PlantCard
                  key={i}
                  plant={plant}
                  index={i}
                  onClick={() =>
                    setSelectedPlant(
                      plant
                    )
                  }
                />
              )
            )}

          </div>

          <div
            className="section-label"
            style={{ marginTop: 8 }}
          >
            Herbal remedy database
          </div>

          <h2
            className="section-title"
            style={{ marginBottom: 16 }}
          >
            Remedy information
          </h2>

          {results.remedy ? (
            <RemedyPanel
              remedy={results.remedy}
            />
          ) : (
            <div className="no-match">

              <div className="no-match-icon">
                🌱
              </div>

              <div className="no-match-title">
                No remedy record found
              </div>

              <p className="no-match-text">
                This species is not yet in
                our herbal remedy database.
                <br />
                We are continuously
                expanding our records of
                West African medicinal
                plants.
              </p>

            </div>
          )}

          <div
            style={{
              marginTop: 40,
              textAlign: "center",
            }}
          >

            <button
              className="btn btn-ghost"
              onClick={handleReset}
              style={{
                background:
                  "var(--white)",

                color:
                  "var(--forest)",

                border:
                  "1px solid var(--cream-dark)",

                boxShadow:
                  "var(--shadow)",
              }}
            >
              🔄 Identify another plant
            </button>

          </div>

        </section>
      )}

      {/* =========================
          FEATURES
      ========================= */}

      <section className="features">

        <div className="features-inner">

          <div
            className="section-label"
            style={{
              color:
                "rgba(200,169,110,0.6)",
            }}
          >
            Why PlantMed
          </div>

          <h2 className="features-heading">
            Built for West African botanics
          </h2>

          <p className="features-sub">
            Powered by the PlantNet API and
            a curated database of Nigerian
            herbal medicine knowledge
          </p>

          <div className="features-grid">

            {[
              {
                icon: "🔬",
                title:
                  "AI-powered identification",
                text:
                  "Deep learning model trained on millions of plant images, with strong coverage of tropical African flora via the PlantNet API.",
              },

              {
                icon: "📚",
                title:
                  "Validated remedy data",
                text:
                  "Herbal remedy records drawn from peer-reviewed ethnobotanical literature, the Nigerian Herbal Pharmacopoeia, and documented traditional practice.",
              },

              {
                icon: "⚕️",
                title:
                  "Safety first",
                text:
                  "Every remedy record includes dosage guidance, contraindications, and an evidence level classification from traditional through clinical.",
              },

              {
                icon: "🌍",
                title:
                  "West African focus",
                text:
                  "Specifically curated for the medicinal plants most relevant to Nigerian and West African communities, with local language names.",
              },
            ].map((f, i) => (

              <div
                key={i}
                className="feature-card"
              >

                <span className="feature-icon">
                  {f.icon}
                </span>

                <div className="feature-title">
                  {f.title}
                </div>

                <p className="feature-text">
                  {f.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <p className="footer-text">

          <strong>
            PlantMed Portal
          </strong>{" "}
          — A Final Year Project ·
          Department of Computer Science

          <br />

          Powered by PlantNet API ·
          Django 4.2 · MySQL 8.0

          <br />

          For educational and informational
          purposes only. Always consult a
          qualified healthcare practitioner.

        </p>

      </footer>
    </>
  );
}