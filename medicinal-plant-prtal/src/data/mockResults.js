export const MOCK_RESULTS = {
  moringa: {
    species: [
      {
        scientificName: "Moringa oleifera",
        commonNames: ["Drumstick tree", "Moringa", "Zogale"],
        family: "Moringaceae",
        genus: "Moringa",
        score: 0.94,
        description:
          "A fast-growing, drought-resistant tree native to the Indian subcontinent, widely cultivated throughout tropical and subtropical regions of Africa.",
      },

      {
        scientificName: "Moringa stenopetala",
        commonNames: ["African moringa", "Cabbage tree"],
        family: "Moringaceae",
        genus: "Moringa",
        score: 0.04,
        description:
          "A closely related species native to Kenya and Ethiopia, also used medicinally in East African traditional medicine.",
      },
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

        "Wound healing — leaf paste applied topically to accelerate tissue repair",
      ],

      partsUsed: "Leaves, seeds, pods, bark, roots",

      preparationMethod:
        "Leaves are dried and powdered for tea infusions or added directly to food. Seed oil is cold-pressed for topical application. Bark decoctions are boiled for 20–30 minutes and cooled before oral administration.",

      dosage:
        "Leaf powder: 2–4g daily in divided doses. Leaf tea: one cup (150ml) two to three times daily. Seed oil: apply topically as needed. Do not exceed 6g leaf powder per day.",

      contraindications:
        "Avoid during pregnancy — uterine-contracting properties documented in animal studies. Contraindicated with anticoagulant medications. Roots should not be consumed orally as they contain potentially toxic compounds at high doses.",

      references: [
        "Anwar, F. et al. (2007). Moringa oleifera: A food plant with multiple medicinal uses. Phytotherapy Research, 21(1), 17–25.",

        "Stohs, S. J., & Hartman, M. J. (2015). Review of the safety and efficacy of Moringa oleifera. Phytotherapy Research, 29(6), 796–804.",

        "Nigerian Natural Medicine Development Agency. (2008). Nigerian Herbal Pharmacopoeia.",
      ],
    },
  },
};

export function getRandomMock() {
  return MOCK_RESULTS.moringa;
}