// Interaktive diagrammer & oversigtsgrafik til værker i Bibliografien
// Samme struktur som data/logia-cards.js (@thomas), nøglet på bogens slug.

export const BIBLIO_CARDS = {
  "a-monk-of-the-west-christianity-and-the-doctrine-of-non-dualism": {
    summaryTitle: "Bogens hovedidé i hverdagsdansk",
    summaryPoints: [
      "Bogen bygger bro mellem to verdener, der ved første øjekast virker som modsætninger: klassisk kristendom og indisk non-dualisme (Advaita, der betyder »ikke-to«).",
      "Forfatteren – en fransk cisterciensermunk, der havde studeret emnet i over 40 år – når frem til, at de to traditioner slet ikke behøver at udelukke hinanden.",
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
          "Hvis man skal forklare bogens hovedidé uden teologisk fagsprog: broen mellem klassisk kristendom og Advaita (»ikke-to«)",
        image: "/assets/biblio/monk-of-the-west-non-dualism.jpg",
        hotspots: [
          {
            id: "nd-1",
            label: "1. »Ikke-to« er ikke én gryde",
            x: 11,
            y: 60,
            title: "1. »Ikke-to« betyder ikke, at alt bare er én stor gryde",
            body: `Mange i Vesten misforstår østlig non-dualisme og tror, den siger, at »alt er Gud«, eller at vores verden bare er en ren indbildning.

Munken forklarer, at verden skam er virkelig – den kan bare ikke eksistere af sig selv. Med et billede fra Bibelen (at vi »lever og ånder« i Gud) viser han, at vi er fuldstændig forbundet til Gud som vores kilde; blev forbindelsen kappet, ville vi øjeblikkeligt ophøre med at findes. Verdens »illusion« består altså kun i, at vi går og tror, den er en selvstændig virkelighed adskilt fra Gud.`,
          },
          {
            id: "nd-2",
            label: "2. Det ensidige skabelsesforhold",
            x: 26,
            y: 60,
            title:
              "2. Gud og verden er ikke to ligeværdige ting over for hinanden",
            body: `Hvis man forestiller sig Gud som én ting oppe i himlen og mennesket som en anden ting nede på jorden, har man skabt en opdeling (»to«).

Munken trækker på middelalderfilosoffen Thomas Aquinas for at vise, at forholdet mellem skaber og skabning kun går én vej: Vi er helt afhængige af Gud for at eksistere, men Gud bliver ikke påvirket eller begrænset af, at vi findes. Derfor er der ingen reel »tohed« mellem Gud og verden, selvom mennesket stadig ikke bliver opløst eller udslettet i Gud.`,
          },
          {
            id: "nd-3",
            label: "3. Rødder i kristen mystik",
            x: 41,
            y: 60,
            title: "3. Kristendommen har selv rummet tanken hele tiden",
            body: `Selvom ordet Advaita kommer fra Indien, peger bogen på, at tanken ikke er fremmed for kristendommen.

Flere store kristne mystikere og digtere – som Meister Eckhart og Dante – har sagt næsten det samme. Eckhart skriver for eksempel, at alt skabt i sig selv er »intet«, men i Gud er det ét med Ham.`,
          },
          {
            id: "nd-4",
            label: "4. Jesus som broen til enhed",
            x: 63,
            y: 60,
            title: "4. Jesus som broen til den dybeste enhed",
            body: `I indisk tænkning er målet at opdage, at ens inderste selv dybest set er ét med det Guddommelige. I kristendommen handler det om, at Gud blev menneske i Jesus Kristus.

Munken argumenterer for, at de to ting foregår på forskellige planer og derfor ikke modsiger hinanden. Han foreslår endda, at for mennesker sker denne dybe forening med Gud netop gennem fællesskabet med Kristus – blandt andet i nadveren.`,
          },
          {
            id: "nd-5",
            label: "5. Større end ordet »person«",
            x: 85,
            y: 60,
            title: "5. Gud er større end ordet »person«",
            body: `Kristne taler normalt om Gud som personlig (Fader, Søn og Helligånd). Munken argumenterer dog – med støtte i tænkeren Nikolaus af Cusa – for, at ordet »person« altid forudsætter en relation til noget andet.

Derfor kan »person« ikke være det allersidste ord om den uendelige Gud, som i sit inderste væsen overskrider alle menneskelige begreber, selv begreber som enhed og treenighed. (Netop dette punkt har senere katolske teologer som Stratford Caldecott dog udfordret, fordi de mener, at kærlighed og relation er selve kernen i Guds treenige væsen.)`,
          },
        ],
        notes: [
          "1. »Ikke-to« betyder ikke, at alt bare er én stor gryde — verden er virkelig, men kan ikke eksistere af sig selv adskilt fra Gud.",
          "2. Gud og verden er ikke to ligeværdige ting over for hinanden — med Thomas Aquinas går afhængigheden kun én vej (fra skabning til skaber).",
          "3. Kristendommen har selv rummet tanken hele tiden — bl.a. hos Meister Eckhart og Dante.",
          "4. Jesus som broen til den dybeste enhed — inkarnationen og Advaita foregår på forskellige planer og forenes i fællesskabet med Kristus (bl.a. i nadveren).",
          "5. Gud er større end ordet »person« (Nikolaus af Cusa) — et punkt senere katolske teologer som Stratford Caldecott har udfordret ud fra Treenighedens kærlighed og relation.",
        ],
      },
    ],
  },
};
