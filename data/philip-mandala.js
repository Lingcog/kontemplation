// Standarddata til Studier → Filipsevangeliet (Ring-komposition, spiral & fraktal udfoldelse)
// Opdelt i 72 tekstafsnit (TA1–TA72) — inspireret af Mary Douglas' "Thinking in Circles" og "helikos tropon"
export const DEFAULT_PHILIP_MANDALA = {
  version: "ta-72-v1",
  nodes: [
    {
      id: "philip-center",
      ring: 0,
      angleDeg: 0,
      range: "TA33–TA40",
      title: "Centrum: Brudekammeret, Sandhed & Lyset",
      color: "#C39A19",
      mirrorId: null,
      notes:
        "• Det essentielle hjerte i Filipsevangeliets ring-komposition (TA33–TA40): her mødes bevægelsen udefra, og herfra foldes alt ud igen.\n• Sandheden kom ikke nøgen ind i verden, men i symboler og billeder — verden kan ikke modtage den på anden måde.\n• Brudekammeret er stedet for den dybeste forening (ikke-dualisme), hvor lys møder lys.",
      branches: [
        {
          id: "ph-br-1",
          range: "TA36",
          title: "Sandhed gennem billeder & symboler",
          notes:
            "Billeder og sakramenter er ikke blot ydre tegn, men den bro hvorigennem den nøgne sandhed kan modtages i verden.",
        },
        {
          id: "ph-br-2",
          range: "TA35–TA38",
          title: "Brudekammerets forening",
          notes:
            "Hvor adskillelsen mellem det ydre og indre heles i ét lys.",
        },
        {
          id: "ph-br-3",
          range: "TA39–TA40",
          title: "Børn af brudekammeret",
          notes:
            "Den der har modtaget lyset her i verden, kan ikke længere holdes tilbage af skyggerne.",
        },
      ],
    },
    // Ydre ring (Ring 3) — Indgang & Kulmination
    {
      id: "philip-outer-a",
      ring: 3,
      angleDeg: 315,
      range: "TA1–TA8",
      title: "Indgang: Navne, sandhed & verdens billeder",
      color: "#2F6F8F",
      mirrorId: "philip-outer-a2",
      notes:
        "• Spiralens begyndelse ved yderkanten (TA1–TA8): sprogets navne i verden er vildledende, men peger ind mod én udelelig virkelighed.\n• Forberedelse af blikket: at skelne mellem verdens ord og åndens realitet.",
      branches: [
        {
          id: "ph-br-oa1",
          range: "TA5–TA6",
          title: "Navne givet til det jordiske",
          notes:
            "Ord som Fader, Søn, Helligånd og Liv bruges i verden som billeder, der skal lede tanken fra det forgængelige til det evige.",
        },
      ],
    },
    {
      id: "philip-outer-a2",
      ring: 3,
      angleDeg: 135,
      range: "TA65–TA72",
      title: "Kulmination: Sløret, lyset & det indre kammer",
      color: "#2F6F8F",
      mirrorId: "philip-outer-a",
      notes:
        "• Spejler indgangen (TA1–TA8) på den modsatte side af ringen og samler hele tæppet i en kosmisk vision.\n• Når forhænget flænges, åbenbares det indre kammer — den der bliver lysets barn, modtager lyset allerede nu.",
      branches: [
        {
          id: "ph-br-oa2",
          range: "TA70–TA72",
          title: "Forhænget & lysets børn",
          notes:
            "Det ydre skjul åbnes indefra, når sjælen forenes med lyset i det hellige kammer.",
        },
      ],
    },
    {
      id: "philip-outer-b",
      ring: 3,
      angleDeg: 45,
      range: "TA9–TA16",
      title: "Opstandelse før døden & åndelig fødsel",
      color: "#3F6B4E",
      mirrorId: "philip-outer-b2",
      notes:
        "• Opstandelsen er ikke blot noget, der sker efter døden — den må erfares mens vi lever i denne verden.\n• Mennesket fødes på ny gennem Ånden og Ordet.",
      branches: [],
    },
    {
      id: "philip-outer-b2",
      ring: 3,
      angleDeg: 225,
      range: "TA57–TA64",
      title: "Kærlighed, frihed & frugt i verden",
      color: "#3F6B4E",
      mirrorId: "philip-outer-b",
      notes:
        "• Spejler TA9–TA16: Den åndelige fødsel viser sig konkret som kærlighed, indre frihed og barmhjertighed i verden.\n• Gnosis uden kærlighed opblæser; kærlighed bygger op.",
      branches: [],
    },
    // Mellemring (Ring 2) — Sakramenter & Metaforer
    {
      id: "philip-mid-c",
      ring: 2,
      angleDeg: 0,
      range: "TA17–TA24",
      title: "De fem mysterier (Sakramenterne)",
      color: "#6E4B8A",
      mirrorId: "philip-mid-c2",
      notes:
        "• Herren gjorde alt i et mysterium: Dåb, Salvelse, Eukaristi, Forløsning og Brudekammer.\n• Hvert trin fører dybere ind fra det ydre mod det indre.",
      branches: [
        {
          id: "ph-br-mc1",
          range: "TA20–TA24",
          title: "Trappen gennem de fem sakramenter",
          notes:
            "Dåb (renselse) → Salvelse (lys/ild) → Eukaristi (forening) → Forløsning (frihed) → Brudekammer (helhed).",
        },
      ],
    },
    {
      id: "philip-mid-c2",
      ring: 2,
      angleDeg: 180,
      range: "TA49–TA56",
      title: "Træet, rødderne & det indre tempel",
      color: "#6E4B8A",
      mirrorId: "philip-mid-c",
      notes:
        "• Spejler sakramenterne (TA17–TA24): Som et træ kun lever ved sine skjulte rødder, hviler templet i det indre.\n• Det Hellige, det Helligere og det Allerhelligste som sjælens rum.",
      branches: [],
    },
    {
      id: "philip-mid-d",
      ring: 2,
      angleDeg: 90,
      range: "TA25–TA28",
      title: "Lys & mørke — modsætningernes søskende",
      color: "#B85A3A",
      mirrorId: "philip-mid-d2",
      notes:
        "• Lys og mørke, liv og død, højre og venstre er søskende — de kan ikke adskilles i denne verden.\n• Derfor må vi se bag om modsætningerne mod den højere enhed.",
      branches: [],
    },
    {
      id: "philip-mid-d2",
      ring: 2,
      angleDeg: 270,
      range: "TA45–TA48",
      title: "Skelneevne: Billeder som bro til sandheden",
      color: "#B85A3A",
      mirrorId: "philip-mid-d",
      notes:
        "• Spejler TA25–TA28: Hvordan sjælen lærer at læse verdens billeder uden at forveksle spejlbilledet med kilden.",
      branches: [],
    },
    // Indre ring (Ring 1) — Tærsklen til Centrum
    {
      id: "philip-in-e",
      ring: 1,
      angleDeg: 330,
      range: "TA29–TA32",
      title: "Salvelsen over dåben & Kristi navn",
      color: "#8E6B38",
      mirrorId: "philip-in-e2",
      notes:
        "• Salvelsen står over dåben — det er fra salvelsen (chrisma), vi kaldes kristne.\n• Den, der er salvet, ejer alt: opstandelsen, lyset, korset og Helligånden.",
      branches: [],
    },
    {
      id: "philip-in-e2",
      ring: 1,
      angleDeg: 150,
      range: "TA41–TA44",
      title: "Sjælens & Åndens forening i billedet",
      color: "#8E6B38",
      mirrorId: "philip-in-e",
      notes:
        "• Spejler TA29–TA32 lige omkring Centrum: Den indre forening mellem sjæl, ånd og det guddommelige billede.",
      branches: [],
    },
  ],
};
