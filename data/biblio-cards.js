// Interaktive diagrammer & oversigtsgrafik til værker i Bibliografien
// Samme struktur som data/logia-cards.js (@thomas), nøglet på bogens slug.

export const BIBLIO_CARDS = {
  "a-monk-of-the-west-christianity-and-the-doctrine-of-non-dualism": {
    summaryTitle: "Kristen Non-Dualisme — De 5 Hovedargumenter",
    summaryPoints: [
      "Skabelsen og den kristne tradition (1–3): Hverken panteisme eller monisme, det ensidige skabelsesforhold og rødder i kristen mystik (bl.a. Meister Eckhart og Dante).",
      "Kristus, personen og det uendelige (4–5): Kristus som bro til enhed gennem inkarnationen og Guds uendelighed ud over menneskelige begreber (Nikolaus af Cusa).",
    ],
    originalSketchUrl: "/assets/biblio/monk-of-the-west-non-dualism.jpg",
    originalSketchTitle:
      "Kristen Non-Dualisme — De 5 Hovedargumenter (A Monk of the West)",
    cards: [
      {
        id: "monk-non-dualism-5-args",
        tabLabel: "De 5 hovedargumenter",
        title: "Kristen Non-Dualisme — De 5 Hovedargumenter",
        subtitle:
          "Hvordan klassisk kristen teologi og ikke-dualitet forenes i »Christianity and the Doctrine of Non-Dualism« af en cisterciensermunk",
        image: "/assets/biblio/monk-of-the-west-non-dualism.jpg",
        hotspots: [
          {
            id: "nd-1",
            label: "Hverken panteisme eller monisme",
            x: 11,
            y: 60,
            title: "1. Hverken panteisme eller monisme",
            body: "Verden er ikke Gud, men har ingen selvstændig eksistens uden for Gud.",
          },
          {
            id: "nd-2",
            label: "Det ensidige skabelsesforhold",
            x: 26,
            y: 60,
            title: "2. Det ensidige skabelsesforhold",
            body: "Skabningen afhænger helt af Gud, men Gud ændres ikke.",
          },
          {
            id: "nd-3",
            label: "Rødder i kristen mystik",
            x: 41,
            y: 60,
            title: "3. Rødder i kristen mystik",
            body: "Tænkere som Meister Eckhart og Dante beskrev allerede den dybe enhed med Gud.",
          },
          {
            id: "nd-4",
            label: "Kristus som bro til enhed",
            x: 63,
            y: 60,
            title: "4. Kristus som bro til enhed",
            body: "Inkarnationen forbinder det menneskelige og guddommelige og åbner vejen til den højeste enhed.",
          },
          {
            id: "nd-5",
            label: "Ud over personbegrebet",
            x: 85,
            y: 60,
            title: "5. Ud over personbegrebet",
            body: "Nikolaus af Cusa viser, at Guds uendelighed overskrider menneskelige begreber.",
          },
        ],
        notes: [
          "1. Hverken panteisme eller monisme: Verden er ikke Gud, men har ingen selvstændig eksistens uden for Gud.",
          "2. Det ensidige skabelsesforhold: Skabningen afhænger helt af Gud, men Gud ændres ikke.",
          "3. Rødder i kristen mystik: Tænkere som Meister Eckhart og Dante beskrev allerede den dybe enhed med Gud.",
          "4. Kristus som bro til enhed: Inkarnationen forbinder det menneskelige og guddommelige og åbner vejen til den højeste enhed.",
          "5. Ud over personbegrebet: Nikolaus af Cusa viser, at Guds uendelighed overskrider menneskelige begreber.",
        ],
      },
    ],
  },
};
