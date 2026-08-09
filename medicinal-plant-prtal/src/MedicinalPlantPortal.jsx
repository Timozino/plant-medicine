import { useState, useRef, useCallback } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --forest: #1A3D2B;
    --forest-deep: #112A1E;
    --forest-mid: #2D5C42;
    --sage: #4A7C59;
    --sage-light: #7AAD8A;
    --gold: #C8A96E;
    --gold-light: #E2C99A;
    --cream: #F5F0E8;
    --cream-dark: #EDE6D6;
    --white: #FFFFFF;
    --coral: #E05C3A;
    --text-dark: #1A1A1A;
    --text-mid: #4A4A4A;
    --text-muted: #7A7A7A;
    --radius: 16px;
    --radius-sm: 8px;
    --shadow: 0 4px 24px rgba(26,61,43,0.12);
    --shadow-lg: 0 12px 48px rgba(26,61,43,0.18);
  }

  body {
    font-family: 'Inter', sans-serif;
    background: var(--cream);
    color: var(--text-dark);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* ─── NAV ─── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 clamp(16px, 4vw, 48px);
    height: 64px;
    background: rgba(26, 61, 43, 0.96);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(200,169,110,0.15);
  }
  .nav-brand {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem; font-weight: 700;
    color: var(--cream);
    text-decoration: none;
  }
  .nav-brand-leaf {
    width: 28px; height: 28px;
    background: var(--gold);
    border-radius: 60% 40% 60% 40% / 40% 60% 40% 60%;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }
  .nav-links {
    display: flex; gap: 24px; align-items: center;
    list-style: none;
  }
  .nav-links a {
    color: rgba(245,240,232,0.75);
    text-decoration: none;
    font-size: 0.875rem; font-weight: 500;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--gold); }
  .nav-cta {
    background: var(--gold); color: var(--forest-deep) !important;
    padding: 8px 18px; border-radius: 20px; font-weight: 600 !important;
  }
  .nav-cta:hover { background: var(--gold-light) !important; color: var(--forest-deep) !important; }
  @media (max-width: 600px) {
    .nav-links { display: none; }
  }

  /* ─── HERO ─── */
  .hero {
    min-height: 100vh;
    background: linear-gradient(160deg, var(--forest-deep) 0%, var(--forest) 55%, var(--forest-mid) 100%);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 96px clamp(16px, 4vw, 48px) 64px;
    position: relative; overflow: hidden;
  }
  .hero-bg-leaf {
    position: absolute; opacity: 0.04;
    width: min(700px, 130vw); height: min(700px, 130vw);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%) rotate(-20deg);
    pointer-events: none;
  }
  .hero-eyebrow {
    font-size: 0.75rem; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 16px; font-weight: 600;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.2rem, 5.5vw, 3.8rem);
    font-weight: 700; color: var(--cream);
    text-align: center; line-height: 1.15;
    max-width: 700px; margin-bottom: 16px;
  }
  .hero-title em {
    font-style: italic; color: var(--gold);
  }
  .hero-sub {
    font-size: clamp(0.95rem, 2vw, 1.1rem);
    color: rgba(245,240,232,0.65);
    text-align: center; max-width: 520px;
    line-height: 1.7; margin-bottom: 48px;
  }

  /* ─── UPLOAD ZONE ─── */
  .upload-zone {
    width: 100%; max-width: 540px;
    border: 2px dashed rgba(200,169,110,0.45);
    border-radius: var(--radius);
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(8px);
    padding: 48px 32px;
    display: flex; flex-direction: column; align-items: center;
    gap: 16px; cursor: pointer;
    transition: border-color 0.2s, background 0.2s, transform 0.2s;
    position: relative;
  }
  .upload-zone:hover, .upload-zone.drag-over {
    border-color: var(--gold);
    background: rgba(200,169,110,0.07);
    transform: translateY(-2px);
  }
  .upload-zone input[type="file"] {
    position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
  }
  .upload-icon {
    width: 64px; height: 64px;
    background: rgba(200,169,110,0.15);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px;
    transition: transform 0.3s;
  }
  .upload-zone:hover .upload-icon { transform: scale(1.1) rotate(-5deg); }
  .upload-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem; color: var(--cream);
    font-weight: 600; text-align: center;
  }
  .upload-hint {
    font-size: 0.8rem; color: rgba(245,240,232,0.45);
    text-align: center; line-height: 1.6;
  }
  .upload-tags {
    display: flex; gap: 8px; flex-wrap: wrap; justify-content: center;
    margin-top: 4px;
  }
  .upload-tag {
    font-size: 0.72rem; font-weight: 500;
    background: rgba(200,169,110,0.12);
    color: var(--gold-light);
    border: 1px solid rgba(200,169,110,0.2);
    padding: 4px 10px; border-radius: 20px;
    text-transform: uppercase; letter-spacing: 0.08em;
  }

  /* ─── PREVIEW ─── */
  .preview-wrap {
    width: 100%; max-width: 540px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(200,169,110,0.2);
    border-radius: var(--radius);
    padding: 16px; display: flex; flex-direction: column; gap: 16px;
  }
  .preview-img {
    width: 100%; height: 220px; object-fit: cover;
    border-radius: var(--radius-sm);
    display: block;
  }
  .preview-actions {
    display: flex; gap: 10px;
  }
  .btn {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 600;
    padding: 12px 24px; border-radius: 100px; border: none;
    cursor: pointer; transition: all 0.2s; white-space: nowrap;
  }
  .btn-primary {
    background: var(--gold); color: var(--forest-deep); flex: 1;
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); }
  .btn-primary:disabled {
    opacity: 0.5; cursor: not-allowed; transform: none;
  }
  .btn-ghost {
    background: rgba(255,255,255,0.08); color: var(--cream);
    border: 1px solid rgba(255,255,255,0.15);
  }
  .btn-ghost:hover { background: rgba(255,255,255,0.14); }

  /* ─── LOADING ─── */
  .loading-wrap {
    display: flex; flex-direction: column; align-items: center; gap: 20px;
    padding: 40px 0;
  }
  .spinner {
    width: 48px; height: 48px;
    border: 3px solid rgba(200,169,110,0.2);
    border-top-color: var(--gold);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text {
    color: rgba(245,240,232,0.6); font-size: 0.9rem; text-align: center;
  }

  /* ─── RESULTS SECTION ─── */
  .results-section {
    padding: clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px);
    max-width: 1100px; margin: 0 auto;
    animation: slideUp 0.5s ease-out;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(32px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .section-label {
    font-size: 0.72rem; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--sage);
    font-weight: 600; margin-bottom: 8px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3.5vw, 2.4rem);
    color: var(--forest); font-weight: 700; margin-bottom: 32px;
  }

  /* ─── IDENTIFICATION CARDS ─── */
  .results-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    gap: 20px; margin-bottom: 48px;
  }
  .plant-card {
    background: var(--white);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    overflow: hidden;
    border: 1px solid transparent;
    transition: all 0.25s;
    cursor: pointer;
  }
  .plant-card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
    border-color: var(--sage-light);
  }
  .plant-card.best-match {
    border-color: var(--gold);
    position: relative;
  }
  .best-badge {
    position: absolute; top: 12px; right: 12px;
    background: var(--gold); color: var(--forest-deep);
    font-size: 0.68rem; font-weight: 700;
    padding: 4px 10px; border-radius: 20px;
    letter-spacing: 0.06em; text-transform: uppercase;
  }
  .card-header {
    background: linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 100%);
    padding: 24px 20px 20px;
    position: relative;
  }
  .card-confidence {
    display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
  }
  .confidence-bar-bg {
    flex: 1; height: 4px; background: rgba(255,255,255,0.15); border-radius: 2px;
  }
  .confidence-bar {
    height: 100%; border-radius: 2px;
    background: linear-gradient(90deg, var(--sage-light), var(--gold));
    transition: width 1s ease-out;
  }
  .confidence-pct {
    font-size: 0.78rem; font-weight: 700;
    color: var(--gold); min-width: 38px; text-align: right;
  }
  .card-sci-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.15rem; font-style: italic;
    color: var(--cream); font-weight: 400; line-height: 1.3;
    margin-bottom: 6px;
  }
  .card-common-name {
    font-size: 0.8rem; color: rgba(245,240,232,0.55);
    font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em;
  }
  .card-body { padding: 18px 20px; }
  .card-meta {
    display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;
  }
  .meta-pill {
    font-size: 0.72rem; font-weight: 500;
    background: var(--cream); color: var(--sage);
    border: 1px solid var(--cream-dark);
    padding: 4px 10px; border-radius: 20px;
  }
  .card-desc {
    font-size: 0.85rem; color: var(--text-mid);
    line-height: 1.65;
  }

  /* ─── REMEDY SECTION ─── */
  .remedy-wrap {
    background: var(--white);
    border-radius: var(--radius);
    box-shadow: var(--shadow-lg);
    overflow: hidden;
    margin-top: 12px;
  }
  .remedy-hero {
    background: linear-gradient(135deg, var(--forest-deep) 0%, var(--forest-mid) 100%);
    padding: 36px 36px 28px;
    display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start;
  }
  .remedy-hero-main { flex: 1; min-width: 200px; }
  .remedy-eyebrow {
    font-size: 0.7rem; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--gold);
    font-weight: 600; margin-bottom: 8px;
  }
  .remedy-plant-name {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.4rem, 3vw, 2rem);
    color: var(--cream); font-style: italic; margin-bottom: 4px;
  }
  .remedy-family {
    font-size: 0.82rem; color: rgba(245,240,232,0.5);
    font-weight: 500;
  }
  .evidence-badge {
    padding: 6px 14px; border-radius: 20px;
    font-size: 0.72rem; font-weight: 700;
    letter-spacing: 0.06em; text-transform: uppercase;
    align-self: flex-start; margin-top: 4px;
  }
  .evidence-traditional {
    background: rgba(200,169,110,0.2); color: var(--gold-light);
    border: 1px solid rgba(200,169,110,0.3);
  }
  .evidence-preclinical {
    background: rgba(74,124,89,0.2); color: var(--sage-light);
    border: 1px solid rgba(74,124,89,0.3);
  }
  .evidence-clinical {
    background: rgba(74,124,89,0.35); color: #90DBA8;
    border: 1px solid rgba(74,124,89,0.5);
  }
  .remedy-tabs {
    display: flex; border-bottom: 1px solid var(--cream-dark);
    padding: 0 36px; gap: 0; overflow-x: auto;
  }
  .remedy-tab {
    font-size: 0.85rem; font-weight: 600; padding: 16px 20px;
    border: none; background: none; cursor: pointer;
    color: var(--text-muted); border-bottom: 2px solid transparent;
    transition: all 0.2s; white-space: nowrap;
    font-family: 'Inter', sans-serif;
  }
  .remedy-tab:hover { color: var(--forest); }
  .remedy-tab.active {
    color: var(--forest); border-bottom-color: var(--sage);
  }
  .remedy-content { padding: 32px 36px; }
  .remedy-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
    gap: 20px;
  }
  .remedy-card {
    background: var(--cream);
    border-radius: var(--radius-sm);
    padding: 20px;
  }
  .remedy-card-label {
    font-size: 0.68rem; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--sage);
    font-weight: 600; margin-bottom: 8px;
  }
  .remedy-card-value {
    font-size: 0.92rem; color: var(--text-dark);
    line-height: 1.6;
  }
  .uses-list {
    display: flex; flex-direction: column; gap: 10px;
  }
  .use-item {
    display: flex; align-items: flex-start; gap: 12px;
    background: var(--cream); border-radius: var(--radius-sm);
    padding: 14px 16px;
  }
  .use-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--sage); flex-shrink: 0; margin-top: 5px;
  }
  .use-text { font-size: 0.9rem; color: var(--text-mid); line-height: 1.6; }
  .warning-box {
    display: flex; gap: 12px; align-items: flex-start;
    background: rgba(224,92,58,0.06); border: 1px solid rgba(224,92,58,0.2);
    border-radius: var(--radius-sm); padding: 16px 18px; margin-top: 16px;
  }
  .warning-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
  .warning-text { font-size: 0.85rem; color: var(--text-mid); line-height: 1.6; }
  .refs-list {
    display: flex; flex-direction: column; gap: 8px;
  }
  .ref-item {
    font-size: 0.82rem; color: var(--text-mid); line-height: 1.6;
    padding-left: 16px; border-left: 2px solid var(--cream-dark);
  }

  /* ─── NO MATCH ─── */
  .no-match {
    background: var(--white); border-radius: var(--radius);
    padding: 40px; text-align: center;
    box-shadow: var(--shadow); margin-top: 12px;
  }
  .no-match-icon { font-size: 48px; margin-bottom: 16px; }
  .no-match-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem; color: var(--forest); margin-bottom: 8px;
  }
  .no-match-text { font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; }

  /* ─── ERROR ─── */
  .error-box {
    background: rgba(224,92,58,0.08); border: 1px solid rgba(224,92,58,0.25);
    border-radius: var(--radius-sm); padding: 16px 20px;
    font-size: 0.88rem; color: #c0392b; line-height: 1.6;
    display: flex; gap: 10px; align-items: flex-start; max-width: 540px; width: 100%;
  }

  /* ─── FEATURES ─── */
  .features {
    padding: clamp(48px, 8vw, 96px) clamp(16px, 4vw, 48px);
    background: var(--forest-deep);
  }
  .features-inner { max-width: 1100px; margin: 0 auto; }
  .features-heading {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.6rem, 3.5vw, 2.2rem);
    color: var(--cream); margin-bottom: 8px;
  }
  .features-sub {
    font-size: 0.95rem; color: rgba(245,240,232,0.5);
    margin-bottom: 40px;
  }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
    gap: 20px;
  }
  .feature-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(200,169,110,0.1);
    border-radius: var(--radius);
    padding: 28px 24px;
    transition: all 0.2s;
  }
  .feature-card:hover {
    background: rgba(255,255,255,0.07);
    border-color: rgba(200,169,110,0.25);
    transform: translateY(-2px);
  }
  .feature-icon {
    font-size: 28px; margin-bottom: 16px; display: block;
  }
  .feature-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.05rem; color: var(--cream);
    margin-bottom: 8px; font-weight: 600;
  }
  .feature-text {
    font-size: 0.85rem; color: rgba(245,240,232,0.5);
    line-height: 1.65;
  }

  /* ─── FOOTER ─── */
  .footer {
    background: var(--forest-deep);
    border-top: 1px solid rgba(200,169,110,0.1);
    padding: 28px clamp(16px, 4vw, 48px);
    text-align: center;
  }
  .footer-text {
    font-size: 0.8rem; color: rgba(245,240,232,0.3);
    line-height: 1.7;
  }
  .footer-text strong { color: rgba(245,240,232,0.6); }

  /* ─── SCROLL CUE ─── */
  .scroll-cue {
    margin-top: 40px; display: flex; flex-direction: column;
    align-items: center; gap: 6px; opacity: 0.4;
    animation: bounce 2s ease-in-out infinite;
  }
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }
  .scroll-cue-line {
    width: 1px; height: 40px;
    background: linear-gradient(to bottom, var(--gold), transparent);
  }
  .scroll-cue-text {
    font-size: 0.68rem; letter-spacing: 0.14em;
    text-transform: uppercase; color: var(--gold);
  }
`;

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_RESULTS = {
  "moringa": {
    species: [
      {
        scientificName: "Moringa oleifera",
        commonNames: ["Drumstick tree", "Moringa", "Zogale"],
        family: "Moringaceae",
        genus: "Moringa",
        score: 0.94,
        description: "A fast-growing, drought-resistant tree native to the Indian subcontinent, widely cultivated throughout tropical and subtropical regions of Africa."
      },
      {
        scientificName: "Moringa stenopetala",
        commonNames: ["African moringa", "Cabbage tree"],
        family: "Moringaceae",
        genus: "Moringa",
        score: 0.04,
        description: "A closely related species native to Kenya and Ethiopia, also used medicinally in East African traditional medicine."
      }
    ],
    remedy: {
      scientificName: "Moringa oleifera",
      commonName: "Drumstick tree",
      localName: "Zogale (Hausa) / Ewe Igbale (Yoruba)",
      family: "Moringaceae",
      evidenceLevel: "Preclinical",
      medicinalUses: [
        "Management of type 2 diabetes — leaf extracts shown to reduce blood glucose levels",
        "Treatment of hypertension — isothiocyanates exhibit vasodilatory properties",
        "Anti-inflammatory conditions — quercetin and kaempferol reduce inflammatory markers",
        "Malnutrition and anaemia — exceptionally rich in iron, calcium, and vitamins A and C",
        "Wound healing — leaf paste applied topically to accelerate tissue repair"
      ],
      partsUsed: "Leaves, seeds, pods, bark, roots",
      preparationMethod: "Leaves are dried and powdered for tea infusions or added directly to food. Seed oil is cold-pressed for topical application. Bark decoctions are boiled for 20–30 minutes and cooled before oral administration.",
      dosage: "Leaf powder: 2–4g daily in divided doses. Leaf tea: one cup (150ml) two to three times daily. Seed oil: apply topically as needed. Do not exceed 6g leaf powder per day.",
      contraindications: "Avoid during pregnancy — uterine-contracting properties documented in animal studies. Contraindicated with anticoagulant medications. Roots should not be consumed orally as they contain potentially toxic compounds at high doses.",
      references: [
        "Anwar, F. et al. (2007). Moringa oleifera: A food plant with multiple medicinal uses. Phytotherapy Research, 21(1), 17–25.",
        "Stohs, S. J., & Hartman, M. J. (2015). Review of the safety and efficacy of Moringa oleifera. Phytotherapy Research, 29(6), 796–804.",
        "Nigerian Natural Medicine Development Agency. (2008). Nigerian Herbal Pharmacopoeia."
      ]
    }
  }
};

function getRandomMock() {
  return MOCK_RESULTS["moringa"];
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function ConfidenceBar({ score }) {
  const pct = Math.round(score * 100);
  return (
    <div className="card-confidence">
      <div className="confidence-bar-bg">
        <div className="confidence-bar" style={{ width: `${pct}%` }} />
      </div>
      <span className="confidence-pct">{pct}%</span>
    </div>
  );
}

function PlantCard({ plant, index, onClick }) {
  const isBest = index === 0;
  return (
    <div className={`plant-card${isBest ? " best-match" : ""}`} onClick={onClick}>
      {isBest && <span className="best-badge">Best match</span>}
      <div className="card-header">
        <ConfidenceBar score={plant.score} />
        <div className="card-sci-name">{plant.scientificName}</div>
        <div className="card-common-name">{plant.commonNames?.[0] || "—"}</div>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="meta-pill">Family: {plant.family}</span>
          <span className="meta-pill">Genus: {plant.genus}</span>
        </div>
        <p className="card-desc">{plant.description}</p>
      </div>
    </div>
  );
}

function RemedyPanel({ remedy }) {
  const [tab, setTab] = useState("uses");

  const evidenceClass = {
    Traditional: "evidence-traditional",
    Preclinical: "evidence-preclinical",
    Clinical: "evidence-clinical",
  }[remedy.evidenceLevel] || "evidence-traditional";

  return (
    <div className="remedy-wrap">
      <div className="remedy-hero">
        <div className="remedy-hero-main">
          <div className="remedy-eyebrow">Herbal remedy information</div>
          <div className="remedy-plant-name">{remedy.scientificName}</div>
          <div className="remedy-family">{remedy.family} · {remedy.localName}</div>
        </div>
        <span className={`evidence-badge ${evidenceClass}`}>
          {remedy.evidenceLevel}
        </span>
      </div>

      <div className="remedy-tabs">
        {[
          { key: "uses", label: "Medicinal uses" },
          { key: "prep", label: "Preparation" },
          { key: "safety", label: "Safety" },
          { key: "refs", label: "References" },
        ].map(t => (
          <button
            key={t.key}
            className={`remedy-tab${tab === t.key ? " active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="remedy-content">
        {tab === "uses" && (
          <div>
            <div className="uses-list">
              {remedy.medicinalUses.map((use, i) => (
                <div key={i} className="use-item">
                  <div className="use-dot" />
                  <span className="use-text">{use}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <div className="remedy-grid">
                <div className="remedy-card">
                  <div className="remedy-card-label">Parts used</div>
                  <div className="remedy-card-value">{remedy.partsUsed}</div>
                </div>
                <div className="remedy-card">
                  <div className="remedy-card-label">Common name</div>
                  <div className="remedy-card-value">{remedy.commonName}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "prep" && (
          <div>
            <div className="remedy-card" style={{ marginBottom: 16 }}>
              <div className="remedy-card-label">Preparation method</div>
              <div className="remedy-card-value">{remedy.preparationMethod}</div>
            </div>
            <div className="remedy-card">
              <div className="remedy-card-label">Dosage</div>
              <div className="remedy-card-value">{remedy.dosage}</div>
            </div>
          </div>
        )}

        {tab === "safety" && (
          <div>
            <div className="warning-box">
              <span className="warning-icon">⚠️</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.88rem", marginBottom: 6, color: "#c0392b" }}>
                  Contraindications & safety
                </div>
                <div className="warning-text">{remedy.contraindications}</div>
              </div>
            </div>
            <div className="remedy-card" style={{ marginTop: 16 }}>
              <div className="remedy-card-label">Evidence level</div>
              <div className="remedy-card-value">
                <strong>{remedy.evidenceLevel}</strong> — This information is for educational purposes only.
                Consult a qualified healthcare practitioner before using any herbal remedy.
              </div>
            </div>
          </div>
        )}

        {tab === "refs" && (
          <div className="refs-list">
            {remedy.references.map((ref, i) => (
              <div key={i} className="ref-item">{ref}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const resultsRef = useRef(null);

  const handleFile = useCallback((f) => {
    if (!f || !f.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, or WEBP).");
      return;
    }
    setError(null);
    setResults(null);
    setSelectedPlant(null);
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleInputChange = useCallback((e) => {
    const f = e.target.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleIdentify = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResults(null);
    setSelectedPlant(null);

    try {
      // Simulate API call delay (replace with real PlantNet API call)
      await new Promise(r => setTimeout(r, 2200));

      // In production, replace with real API call:
      // const formData = new FormData();
      // formData.append("images", file);
      // formData.append("organs", "leaf");
      // const res = await fetch(
      //   "https://my-api.plantnet.org/v2/identify/all?api-key=YOUR_KEY",
      //   { method: "POST", body: formData }
      // );
      // const data = await res.json();

      const data = getRandomMock();
      setResults(data);
      setSelectedPlant(data.species[0]);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setError("Unable to connect to the identification service. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPreview(null);
    setFile(null);
    setResults(null);
    setSelectedPlant(null);
    setError(null);
  };

  return (
    <>
      <style>{STYLES}</style>

      {/* NAV */}
      <nav className="nav">
        <a className="nav-brand" href="#">
          <div className="nav-brand-leaf">🌿</div>
          PlantMed
        </a>
        <ul className="nav-links">
          <li><a href="#">About</a></li>
          <li><a href="#">Browse plants</a></li>
          <li><a href="#">Research</a></li>
          <li><a href="#" className="nav-cta">Get started</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        {/* Background SVG leaf */}
        <svg className="hero-bg-leaf" viewBox="0 0 200 200" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C140 10, 190 50, 190 100 C190 150, 140 190, 100 190 C60 190, 10 150, 10 100 C10 50, 60 10, 100 10Z"/>
          <path d="M100 10 Q130 60 100 190" stroke="white" strokeWidth="4" fill="none"/>
          <path d="M100 60 Q130 80 150 100" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M100 80 Q70 95 50 120" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M100 110 Q135 120 160 140" stroke="white" strokeWidth="2" fill="none"/>
        </svg>

        <div className="hero-eyebrow">PlantNet API · West African Flora · Herbal Medicine</div>
        <h1 className="hero-title">
          Identify any <em>medicinal plant</em>,<br/>unlock its healing knowledge
        </h1>
        <p className="hero-sub">
          Upload a photo of any plant leaf, flower, or fruit. Our AI identifies the species
          and delivers validated herbal remedy information from West African botanical research.
        </p>

        {!preview && !loading && (
          <div
            className={`upload-zone${dragOver ? " drag-over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleInputChange}
            />
            <div className="upload-icon">🌿</div>
            <div className="upload-title">Drop a plant photo here</div>
            <div className="upload-hint">
              Works best with clear photos of leaves, flowers, or fruits.<br/>
              Drag & drop or click to browse your device.
            </div>
            <div className="upload-tags">
              <span className="upload-tag">Leaves</span>
              <span className="upload-tag">Flowers</span>
              <span className="upload-tag">Fruits</span>
              <span className="upload-tag">Bark</span>
            </div>
          </div>
        )}

        {error && (
          <div className="error-box">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {preview && !loading && !results && (
          <div className="preview-wrap">
            <img src={preview} alt="Plant preview" className="preview-img" />
            <div className="preview-actions">
              <button className="btn btn-primary" onClick={handleIdentify}>
                🔍 Identify this plant
              </button>
              <button className="btn btn-ghost" onClick={handleReset}>
                ✕ Remove
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-wrap">
            <div className="spinner" />
            <div className="loading-text">
              Analysing your plant image with PlantNet AI…<br/>
              <span style={{ opacity: 0.6, fontSize: "0.8rem" }}>Querying herbal remedy database</span>
            </div>
          </div>
        )}

        {!preview && !loading && (
          <div className="scroll-cue">
            <div className="scroll-cue-text">Explore</div>
            <div className="scroll-cue-line" />
          </div>
        )}
      </section>

      {/* RESULTS */}
      {results && (
        <section className="results-section" ref={resultsRef}>
          <div className="section-label">Identification results</div>
          <h2 className="section-title">
            {results.species.length} species identified
          </h2>

          <div className="results-grid">
            {results.species.map((plant, i) => (
              <PlantCard
                key={i}
                plant={plant}
                index={i}
                onClick={() => setSelectedPlant(plant)}
              />
            ))}
          </div>

          <div className="section-label" style={{ marginTop: 8 }}>
            Herbal remedy database
          </div>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            Remedy information
          </h2>

          {results.remedy ? (
            <RemedyPanel remedy={results.remedy} />
          ) : (
            <div className="no-match">
              <div className="no-match-icon">🌱</div>
              <div className="no-match-title">No remedy record found</div>
              <p className="no-match-text">
                This species is not yet in our herbal remedy database.<br/>
                We are continuously expanding our records of West African medicinal plants.
              </p>
            </div>
          )}

          <div style={{ marginTop: 40, textAlign: "center" }}>
            <button className="btn btn-ghost" onClick={handleReset}
              style={{ background: "var(--white)", color: "var(--forest)", border: "1px solid var(--cream-dark)", boxShadow: "var(--shadow)" }}>
              🔄 Identify another plant
            </button>
          </div>
        </section>
      )}

      {/* FEATURES */}
      <section className="features">
        <div className="features-inner">
          <div className="section-label" style={{ color: "rgba(200,169,110,0.6)" }}>
            Why PlantMed
          </div>
          <h2 className="features-heading">Built for West African botanics</h2>
          <p className="features-sub">
            Powered by the PlantNet API and a curated database of Nigerian herbal medicine knowledge
          </p>
          <div className="features-grid">
            {[
              { icon: "🔬", title: "AI-powered identification", text: "Deep learning model trained on millions of plant images, with strong coverage of tropical African flora via the PlantNet API." },
              { icon: "📚", title: "Validated remedy data", text: "Herbal remedy records drawn from peer-reviewed ethnobotanical literature, the Nigerian Herbal Pharmacopoeia, and documented traditional practice." },
              { icon: "⚕️", title: "Safety first", text: "Every remedy record includes dosage guidance, contraindications, and an evidence level classification from traditional through clinical." },
              { icon: "🌍", title: "West African focus", text: "Specifically curated for the medicinal plants most relevant to Nigerian and West African communities, with local language names." },
            ].map((f, i) => (
              <div key={i} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <div className="feature-title">{f.title}</div>
                <p className="feature-text">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer-text">
          <strong>PlantMed Portal</strong> — A Final Year Project · Department of Computer Science<br/>
          Powered by PlantNet API · Django 4.2 · MySQL 8.0<br/>
          For educational and informational purposes only. Always consult a qualified healthcare practitioner.
        </p>
      </footer>
    </>
  );
}