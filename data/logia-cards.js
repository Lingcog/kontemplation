// Digitaliserede, interaktive symbolkort for udvalgte logia i Thomasevangeliet
// Kobles direkte ind under temaerne på guldcirklen (f.eks. Logia 7–9).

export const LOGIA_CARDS = {
  "thomas-2-3": {
    summaryTitle: "Logion 2 + 3 sammenfattende",
    summaryPoints: [
      "Logion 2 (26/7-25): Fra rutine og overflade mod selvstændighed, frihed, søgen, hjertets forbundenhed og indre suverænitet (wuwei).",
      "Logion 3 (27/7-25): Gennem opmærksom søgen åbnes gnosis om (1) det sande selv og (2) Abba — resultatet er erkendelsen af, at du er fuldt ud kendt af Gud.",
    ],
    originalSketchUrl: "/assets/studies/logion-2-3-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 2 & 3",
    cards: [
      {
        id: "logion-2",
        number: 2,
        title: "Logion 2 — Livsblik, sandheder & suverænitet",
        subtitle: "26/7-25 · Spørgsmål til læreren, livets bue, hjertet og wuwei",
        image: "/assets/studies/logion-2-watercolor.jpg",
        hotspots: [
          {
            id: "l2-questions",
            label: "Spørg læreren",
            x: 17,
            y: 34,
            title: "5 spørgsmål til læreren",
            body: `1. Hvordan kan jeg leve tro mod min oprindelige natur?
2. Hvordan kan jeg lade det sande jeg lyse igennem?
3. Er der skyggesider forbundet med det sande selv?
4. Hvordan kan jeg få øje på alle dele af min personlighed?
5. Hvordan når jeg fra via negativa til via positiva?`,
          },
          {
            id: "l2-routine",
            label: "Livsblik: Rutine",
            x: 47,
            y: 45,
            title: "Livsblik — Rutine (alder 20–40+)",
            body: `• Grøn zone i livskurven: Rutine — overflade, anerkendelse.
• En fase hvor blikket let fastholdes i det ydre og vante.`,
          },
          {
            id: "l2-freedom",
            label: "Frihed & søgen",
            x: 80,
            y: 26,
            title: "Livsblik — Selvstændighed, frihed & søgen",
            body: `• Rød/gylden opstigning på livskurven: Selvstændighed, frihed og søgen.
• Bevægelsen mod at leve tro mod sin oprindelige natur.`,
          },
          {
            id: "l2-heart",
            label: "Sandheder & hjertet",
            x: 32,
            y: 72,
            title: "Sandheder — det guddommelige & hjertet",
            body: `• Det guddommelige er en realitet → ønsker mig godt, søger enhed, alt er forbundet.
• Det er muligt at opfatte det.
• Knyttet til hjertet — at tømme sig selv.
• Etisk: Det vigtigste er at forbinde → hele.`,
          },
          {
            id: "l2-crown",
            label: "Suverænitet & wuwei",
            x: 72,
            y: 66,
            title: "Kronen — Suverænitet & wuwei",
            body: `• Suverænitet (bestemmelse) — sandhed som en del af mig.
• Wuwei: uanstrengt handlen i samklang med helheden.`,
          },
        ],
        notes: [
          "Fem kernespørgsmål til læreren om oprindelig natur, det sande jeg, skyggesider, hele personligheden og vejen fra via negativa til via positiva.",
          "Livsblik: Bevægelsen fra rutine (overflade, anerkendelse) mod selvstændighed, frihed og søgen.",
          "Sandheder: Det guddommelige er en realitet, der ønsker os godt og søger enhed — knyttet til hjertet og at tømme sig selv.",
          "Etisk kerne: Det vigtigste er at forbinde og hele; kronen symboliserer indre suverænitet (bestemmelse) og wuwei.",
        ],
      },
      {
        id: "logion-3",
        number: 3,
        title: "Logion 3 — Abba, det sande selv & Gnosis",
        subtitle: "27/7-25 · Indadvendt persona over for det ekspanderende sande selv",
        image: "/assets/studies/logion-3-watercolor.jpg",
        hotspots: [
          {
            id: "l3-abba",
            label: "Abba (helheden)",
            x: 38,
            y: 12,
            title: "Abba — det omsluttende guddommelige rum",
            body: `• Den yderste åbne cirkel: Abba — kilden som omslutter både tid og rum og vores indre.`,
          },
          {
            id: "l3-true-self",
            label: "Sande selv",
            x: 40,
            y: 46,
            title: "Det sande selv — ekspanderende",
            body: `• Det sande selv bevæger sig ekspanderende udad i alle retninger.
• Det er en levende afspejling af Gud inden i tid og rum.`,
          },
          {
            id: "l3-unknown",
            label: "Ukendte områder",
            x: 29,
            y: 66,
            title: "Ukendte områder",
            body: `• Skjulte eller endnu ubevidste dele i det indre rum, som søgen og opmærksomhed gradvist kaster lys over.`,
          },
          {
            id: "l3-false-self",
            label: "Falske selv (maske)",
            x: 57,
            y: 66,
            title: "Falske selv — persona (maske)",
            body: `• Indadvendt (pile rettet indad mod et lukket centrum).
• Selvreflekterende → skabes ego.`,
          },
          {
            id: "l3-gnosis",
            label: "Søgen → Gnosis",
            x: 78,
            y: 48,
            title: "Søgen (bevidsthed & opmærksomhed) → Gnosis",
            body: `• Mål: Gnosis (dyb erkendelse) om:
  1. Sandt selv
  2. Abba
• Resultat: Du er fuldt ud kendt af Gud.`,
          },
        ],
        notes: [
          "Abba omslutter tid og rum, hvori både det sande selv, ukendte områder og det falske selv udfolder sig.",
          "Falske selv (persona / maske): indadvendt og selvreflekterende — her skabes egoet.",
          "Sande selv: ekspanderende udad som en afspejling af Gud.",
          "Søgen (bevidsthed og opmærksomhed) fører til gnosis om (1) det sande selv og (2) Abba — med resultatet: Du er fuldt ud kendt af Gud.",
        ],
      },
    ],
  },
  "thomas-6": {
    originalSketchUrl: "/assets/studies/logion-6-7-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 6 & 7",
    cards: [
      {
        id: "logion-6",
        number: 6,
        title: "Logion 6 — »Gør ikke det du hader«",
        subtitle: "Sandhed som u-glemsel (alétheia), den sande kurs og indre forankring",
        image: "/assets/studies/logion-6-watercolor.jpg",
        hotspots: [
          {
            id: "l6-truth",
            label: "Sandhed / Himmelen",
            x: 50,
            y: 14,
            title: "Sandhed på græsk (alétheia): ikke glemme",
            body: `• Sandhed / Himmelen: Alt er åbenbaret — lys over løgn.
• Sandhed er det, der passer med virkeligheden.`,
          },
          {
            id: "l6-forget",
            label: "Løgn & glemsel",
            x: 18,
            y: 20,
            title: "At leve i løgn",
            body: `• At leve i løgn er at leve i glemsel.
• At leve adskilt fra sin oprindelse.`,
          },
          {
            id: "l6-pressure",
            label: "Pres & afvigelse",
            x: 27,
            y: 50,
            title: "Vi afviger — pres fra omgivelser",
            body: `• Når pres fra omgivelserne trækker os væk fra vores indre kompas, afviger vi vandret fra den kurs, vi ved er sand.`,
          },
          {
            id: "l6-course",
            label: "Den sande kurs",
            x: 50,
            y: 50,
            title: "Den kurs vi ved er sand",
            body: `• At vende tilbage til den lodrette akse: sandhed, som passer med virkeligheden.
• »Gør ikke det du hader« — handl ikke imod det, du dybest set ved er sandt.`,
          },
          {
            id: "l6-anchor",
            label: "Forankret i noget større",
            x: 50,
            y: 84,
            title: "Indre lys & forankring",
            body: `• Man lever indefra i overensstemmelse med sit indre lys.
• Identitet er forankret i noget større.`,
          },
        ],
        notes: [
          "Sandhed på græsk (alétheia) betyder »ikke glemme« — at leve i løgn er at leve i glemsel, adskilt fra sin oprindelse.",
          "Sandhed / Himmelen: Alt er åbenbaret — lys over løgn; sandhed er det, der passer med virkeligheden.",
          "Pres fra omgivelserne får os til at afvige fra den kurs, vi ved er sand.",
          "At leve indefra i overensstemmelse med sit indre lys giver en identitet, der er forankret i noget større.",
        ],
      },
    ],
  },
  "thomas-7-9": {
    summaryTitle: "Logion 7 + 8 + 9 sammenfattende",
    summaryPoints: [
      "Logion 7: En spirituel fødekæde — alkymi hvor mennesket integrerer løvens instinkt og løftes i fællesskab med åndelige egenskaber.",
      "Logion 8 + 9: Guds plan er at høste energi fra (1) vores bevidsthed (havet) og (2) vores væren (jorden).",
      "Samlet formål: At forandre os gennem indre åbenhed, skelneevne, kærlighed i handling og kultivering af hjertet.",
    ],
    originalSketchUrl: "/assets/studies/logion-8-9-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 8 & 9",
    cards: [
      {
        id: "logion-7",
        number: 7,
        title: "Logion 7 — En spirituel fødekæde",
        subtitle: "Alkymi, Nadveren, ego'ets fire dyr og centrerende/velkommende integration",
        image: "/assets/studies/logion-7-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-6-7-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 6 & 7",
        hotspots: [
          {
            id: "l7-spirit",
            label: "Åndelige væsner",
            x: 50,
            y: 19,
            title: "Åndelige væsner — spirituelle egenskaber",
            body: `• Spirituelle egenskaber: Glæde, tro, kærlighed.
• Integrerer mennesket i et højere fællesskab og relation.`,
          },
          {
            id: "l7-human",
            label: "Menneske (Alkymi)",
            x: 50,
            y: 50,
            title: "Menneske — ALKYMI",
            body: `• Mennesket integrerer (optager) og transformerer løvens energi.
• I fællesskab og relation viser vi åndelige egenskaber og kanaliserer Guds kærlighed videre.`,
          },
          {
            id: "l7-lion",
            label: "Løve (instinkt)",
            x: 50,
            y: 81,
            title: "Løve — instinkt, det dyriske & egoisme",
            body: `• Løven repræsenterer instinkt, det dyriske og egoisme.
• Når løven »spises« (integreres bevidst), forvandles rå livskraft (passion) i stedet for at styre os.`,
          },
          {
            id: "l7-eucharist",
            label: "Nadveren & handling",
            x: 21,
            y: 39,
            title: "Nadveren (Corpus verum · 1 Kor 11,28)",
            body: `• Vi optager Kristus og hans værdier (Corpus verum — 1 Kor 11,28).
• Fællesskab & relation → viser åndelige egenskaber.
• Handling for andre: Kanalisér Guds kærlighed videre.`,
          },
          {
            id: "l7-ego",
            label: "Ego'et & integration",
            x: 79,
            y: 63,
            title: "Ego'et, de 4 dyr & integration (alkymi)",
            body: `• De 4 dyrs kvaliteter ↔ ego'ets skyggesider:
  - Løve (passion) ↔ Vrede
  - Ugle (klogskab) ↔ Apati / kold ugle (rationalitet)
  - Svane (trofasthed / aggressivitet) ↔ Ønske om anerkendelse / stolt svane
  - Æsel (stædighed) ↔ Skuffelser (uindfriede forventninger) / trist æsel (depression)
• Integration:
  - Centrerende: stilhed og opløses i Guds kærlighed
  - Velkommende: åbne for følelsen, råde varme (alkymi)`,
          },
        ],
        notes: [
          "Den spirituelle fødekæde (alkymi): Løve (instinkt, egoisme) → integreres og transformeres af Mennesket → løftes ind i Åndelige væsner (glæde, tro, kærlighed).",
          "Nadveren (Corpus verum, 1 Kor 11,28): Vi optager Kristus og hans værdier og kanaliserer Guds kærlighed videre i handling for andre.",
          "Ego'ets spiral spejler de fire dyr: Løve (passion/vrede), Ugle (klogskab/apati), Svane (trofasthed/stolthed), Æsel (stædighed/skuffelse og depression).",
          "Integration sker gennem centrerende bøn (stilhed, opløses i Guds kærlighed) og velkommende praksis (åbne for følelsen med varme — alkymi).",
        ],
      },
      {
        id: "logion-8",
        number: 8,
        title: "Logion 8 — Fiske efter mening (tid og rum)",
        subtitle: "Bevidsthedens hav, forestillingsevnens net og den store fisk",
        image: "/assets/studies/logion-8-watercolor.jpg",
        hotspots: [
          {
            id: "l8-heart",
            label: "Hjertet & skelneevne",
            x: 30,
            y: 31,
            title: "Hjertet → Skelneevne (visdom)",
            body: `• Gode kriterier: Kvalitet fremfor kvantitet (større involvering).
• Mine kriterier: Forståelse, ahá, forbindelse, større billeder, sammenhænge, mening, mønstre.
• Bidrager til Åndens frugter og Riget — både i mig selv og i verden.`,
          },
          {
            id: "l8-net",
            label: "Båden & nettet",
            x: 62,
            y: 34,
            title: "Nettet — den kreative forestillingsevne",
            body: `• Nettet »fanger alt« i tid og rum.
• Vores kreative forestillingsevne kaster nettet ud i eksistensens hav og trækker indtryk, oplevelser og billeder op til bevidstheden.`,
          },
          {
            id: "l8-small-fish",
            label: "Små fisk (give slip)",
            x: 44,
            y: 63,
            title: "Små fisk — at give slip",
            body: `• Entities, experiences, realities (billeder) og »objects of meaning (unified form)«.
• Vi øver os i at give slip på de mange små fisk, så vi ikke fastholdes i det flygtige, men vælger kvalitet fremfor kvantitet.`,
          },
          {
            id: "l8-surface",
            label: "Havoverfladen",
            x: 82,
            y: 38,
            title: "Havoverfladen — bevidste / ubevidste",
            body: `• Grænsen mellem det bevidste og det ubevidste.
• Guddommelig intelligens og eksistensens hav under overfladen.`,
          },
          {
            id: "l8-big-fish",
            label: "Den store fisk",
            x: 72,
            y: 76,
            title: "Den store fisk — »Ren væren«",
            body: `• Det ene væsentlige, som hjertets visdom genkender og vælger fremfor mængden af små fisk.
• Ren væren — forberedende arbejde for inkarnationen.`,
          },
        ],
        notes: [
          "Havoverfladen adskiller det bevidste og det ubevidste — eksistensens hav og den guddommelige intelligens.",
          "Nettet er den kreative forestillingsevne, som »fanger alt«: oplevelser, billeder og meningsformer.",
          "Hjertet giver skelneevne (visdom): at vælge kvalitet fremfor kvantitet og give slip på de små fisk til fordel for den store fisk (»ren væren«).",
          "Mine kriterier: forståelse, ahá, forbindelse, større billeder, sammenhænge, mening og mønstre, som bidrager til Åndens frugter og Riget.",
        ],
      },
      {
        id: "logion-9",
        number: 9,
        title: "Logion 9 — Så i god jord",
        subtitle: "Hjertets fire tilstande, kultivering og høsten mod himlen",
        image: "/assets/studies/logion-9-watercolor.jpg",
        hotspots: [
          {
            id: "l9-road",
            label: "Trafikeret vej",
            x: 18,
            y: 59,
            title: "Trafikeret vej — hjertets tilstande",
            body: `• En af tilstandene i vores hjerte: hårdt trampet, travl og uimodtagelig.
• Karmisk lov — frøene kan ikke slå rod, hvor opmærksomheden aldrig falder til ro.`,
          },
          {
            id: "l9-thorns",
            label: "Torne",
            x: 39,
            y: 50,
            title: "Torne",
            body: `• Bekymringer, støj og indre forviklinger, der kvæler det nye liv, før det når at vokse op.`,
          },
          {
            id: "l9-good-soil",
            label: "Den gode jord & høsten",
            x: 61,
            y: 38,
            title: "Den gode jord — høsten rettes mod himlen",
            body: `• Den gode jord = et modtageligt hjerte og kultiveret jord.
• Frøet er guddommeligt liv (intelligente væsner kastes ned til jorden).
• Korn = næringsstoffer, liv med vision og vilje → mod det himmelske / vores sti.
• Høsten rettes mod himlen: din kreative energi, som du sender op i kosmos.`,
          },
          {
            id: "l9-rocks",
            label: "Klipper & kultivering",
            x: 82,
            y: 57,
            title: "Klipper — vores mission: at kultivere hjertet",
            body: `• Gud dyrker verden — vores mission er at udvide det dyrkede område i hjertet.
• Vi kan kultivere hjertet gennem:
  1) En indre åbenhed
  2) At tømme hjertet`,
          },
        ],
        notes: [
          "Jordtyperne er tilstande i vores hjerte: trafikeret vej, torne, den gode jord og klipper.",
          "Frøet er guddommeligt liv; den gode jord er et modtageligt, kultiveret hjerte, hvor korn vokser op som liv med vision og vilje.",
          "Høsten rettes mod himlen: den kreative energi, som vi sender op i kosmos.",
          "Gud dyrker verden — vores mission er at udvide det dyrkede område i hjertet gennem (1) indre åbenhed og (2) at tømme hjertet.",
        ],
      },
    ],
  },
  "thomas-9-11": {
    summaryTitle: "Logion 10 + 11 sammenfattende",
    summaryPoints: [
      "Logion 10 (8/7-25): Den alkemiske ild begynder i hjertet (Yin/Yang), opflammer alle væsener i kosmos og fører historien frem mod Shekinah-nærvær.",
      "Logion 11: Den samme ild (fra Logion 10 & Logion 7) løfter os gennem fem opstigende lag — fra erkendelse af tvilling-naturen (Imago Christi) til enheden, hvor alle skel forsvinder og Gud bliver alt i alle.",
    ],
    originalSketchUrl: "/assets/studies/logion-10-11-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 10 & 11",
    cards: [
      {
        id: "logion-10",
        number: 10,
        title: "Logion 10 — Alkemisk ild & Shekinah",
        subtitle: "8/7-25 · Transmutation i hjertet, kosmos' struktur og nærværets ild",
        image: "/assets/studies/logion-10-watercolor.jpg",
        hotspots: [
          {
            id: "l10-fire-light",
            label: "Alkemisk ild → Lys",
            x: 17,
            y: 60,
            title: "Alkemisk ild & lys (lidelse → herlighed)",
            body: `• Ild: ødelæggende, rensende, straf — gennem lidelse.
• Lys: oplysende — lys der skinner til Guds ære (lyset af Guds herlighed).`,
          },
          {
            id: "l10-heart",
            label: "Hjertet (Yin / Yang)",
            x: 50,
            y: 40,
            title: "Transmutation begynder i hjertet",
            body: `• Hjertet i midten af Yin og Yang omgivet af alkemisk ild.
• Den brændende busk / de vises ild i hjertet → starter også sociale omvæltninger.`,
          },
          {
            id: "l10-cosmos",
            label: "Kosmos & sædekorn",
            x: 66,
            y: 24,
            title: "Kosmos — systemets struktur & sædekorn",
            body: `• Sædekorn tændes langs kosmos' struktur.
• Alle væsener skal opflammes af Guds nærhed.`,
          },
          {
            id: "l10-history",
            label: "Historie & årvågenhed",
            x: 63,
            y: 81,
            title: "Historie — Gud er årvågen",
            body: `• Gennem historien våger Gud over de tændte gnister, indtil alt til sidst samles i nærværet.`,
          },
          {
            id: "l10-shekinah",
            label: "Shekinah & praksis",
            x: 84,
            y: 76,
            title: "Shekinah (nærvær) — Hvordan leger jeg med ild?",
            body: `1. Tillader at jeg bliver tændt?
2. Min praksis med stilhed
3. Shekinah-nærvær
4. Ikke frygte selvets opløsning (brænder)`,
          },
        ],
        notes: [
          "Alkemisk ild har to sider: ødelæggende/rensende ild og oplysende lys, der skinner til Guds ære.",
          "Transmutation begynder i hjertet (Yin/Yang), omgivet af kosmos' struktur, hvor alle væsener skal opflammes af Guds nærhed.",
          "Gennem historien er Gud årvågen frem mod Shekinah (nærvær) til sidst.",
          "Fire spørgsmål om at »lege med ild«: tillade at blive tændt, praksis med stilhed, Shekinah-nærvær og ikke frygte selvets opløsning.",
          "Notat (8/7-25): Sparsomt med ild sammenlignet med de vises ild i hjertet — den brændende busk starter sociale omvæltninger.",
        ],
      },
      {
        id: "logion-11",
        number: 11,
        title: "Logion 11 — De 5 opstigende lag af ild",
        subtitle: "Fra tvilling-natur (Imago Christi) til enhed: »Gud bliver alt i alle«",
        image: "/assets/studies/logion-11-watercolor.jpg",
        hotspots: [
          {
            id: "l11-layer1",
            label: "1. Tvilling-natur",
            x: 59,
            y: 85,
            title: "Lag 1 — Erkende din tvilling-natur (Imago Christi)",
            body: `• Hvad vil du gøre? — Erkendelse af din tvilling-natur (over ego'et).
• Er vores tvilling Imago Christi — et arketypisk billede, som vi kan ledes af?
• (Logion 22: at udskifte ét billede med et andet).`,
          },
          {
            id: "l11-layer2",
            label: "2. Ind i lyset igen",
            x: 59,
            y: 69,
            title: "Lag 2 — Træder ind i lyset (igen)",
            body: `• Hvad vil du gøre? — Ilden fører os ind i opstigningen.
• At træde ind i lyset igen.`,
          },
          {
            id: "l11-layer3",
            label: "3. Åndelig energi",
            x: 59,
            y: 52,
            title: "Lag 3 — Spiser det døde → Åndelig energi",
            body: `• Forbundet med Logion 7 (fødekæden) og ilden fra Jesus (Logion 10).
• Det døde »spises« og forvandles til åndelig energi i samspil med højere intelligenser.`,
          },
          {
            id: "l11-layer4",
            label: "4. Levende evigt",
            x: 59,
            y: 34,
            title: "Lag 4 — Levende evigt / Døde",
            body: `• Skellet mellem det, der er dødt, og det, der er levende evigt i opstigningen.`,
          },
          {
            id: "l11-layer5",
            label: "5. Alt bliver ét",
            x: 59,
            y: 14,
            title: "Lag 5 — Skel forsvinder: »Gud bliver alt i alle«",
            body: `• Alle skel forsvinder.
• Alt bliver én virkelighed — ét: »Gud bliver alt i alle«.`,
          },
        ],
        notes: [
          "Lag 1: Erkende din tvilling-natur (Imago Christi som arketypisk billede at ledes af; jf. Logion 22 om at udskifte et billede med et andet).",
          "Lag 2: Gennem ilden træder vi ind i lyset igen — opstigningen begynder.",
          "Lag 3: Forbundet med Logion 7 og 10 — det døde spises og forvandles til åndelig energi i kontakt med højere intelligenser.",
          "Lag 4: Bevægelsen fra de døde til det, som er levende evigt.",
          "Lag 5: Skel forsvinder — alt bliver én virkelighed, ét: »Gud bliver alt i alle«.",
        ],
      },
    ],
  },
  "thomas-11-15": {
    summaryTitle: "Logion 12–15 sammenfattende",
    summaryPoints: [
      "Logion 12: Jakob den Retfærdige — »bryllup mellem himmel og jord«, hvor indre intention og ydre handling spejler hinanden i forbundethed.",
      "Logion 13: Hvem er Mesteren? Den ordløse kontemplative vej, hvor en levende kilde (den indre lærer) strømmer op mellem himmel og jord.",
      "Logion 14: Fra det ydre (»se mig«) til den indre rejse gennem åbenhed, rummelighed og frihed — og helbredelse gennem nærvær og stilhed.",
      "Logion 15: Synet af Gud gennem NU'et, med hjertets øje og erfaringen af proskynesis i mødet med den Ufødte.",
    ],
    originalSketchUrl: "/assets/studies/logion-12-13-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 12 & 13",
    cards: [
      {
        id: "logion-12",
        number: 12,
        title: "Logion 12 — Bryllup mellem himmel og jord (Jakob)",
        subtitle: "Ret færd, intention og handling i forbundethed",
        image: "/assets/studies/logion-12-watercolor.jpg",
        hotspots: [
          {
            id: "l12-course",
            label: "Ret færd & kurs",
            x: 20,
            y: 26,
            title: "Ret færd — rigtig adfærd & kurs",
            body: `• En af Gud er den, i hvem himmelen og jorden spejler sig.
• At holde den rette kurs i både indre retning og ydre adfærd.`,
          },
          {
            id: "l12-heaven",
            label: "Himmel (Intention)",
            x: 69,
            y: 26,
            title: "Intention — Himmel",
            body: `• Motivet og det indre er vigtigst (profeterne).
• Rigtige koordinater for Guds rige begynder i en ren intention.`,
          },
          {
            id: "l12-marriage",
            label: "Bryllup himmel & jord",
            x: 69,
            y: 50,
            title: "Bryllup mellem himmel og jord",
            body: `• Kredsløbet mellem intention (himmel) og handling (jord).
• Koordinater for Guds rige (rigtige).
• Han ser Gud i alt — én der lever i forbundethed.`,
          },
          {
            id: "l12-earth",
            label: "Jord (Handling)",
            x: 69,
            y: 74,
            title: "Handling — Jord",
            body: `• Tro → social retfærdighed og gode gerninger (opførsel over for andre).
• Når himmel og jord forenes, bliver det indre synligt i handling.`,
          },
          {
            id: "l12-james",
            label: "Jakob: Visdom & rod",
            x: 34,
            y: 72,
            title: "Jakob — Visdom & årsagens rod",
            body: `• Årsagens rod: Begær → Tale → Afstand (til mennesker og til Gud).
• Tro → social retfærdighed og gode gerninger.
• Motivet / det indre er det vigtigste (profeterne).`,
          },
        ],
        notes: [
          "»En af Gud er den, i hvem himmelen og jorden spejler sig« — bryllup mellem himmel (intention) og jord (handling).",
          "Koordinater for Guds rige: at se Gud i alt og leve i forbundethed, ret færd og rigtig adfærd.",
          "Jakob (visdom): Årsagens rod er Begær → Tale → Afstand til både mennesker og Gud.",
          "Tro fører til social retfærdighed og gode gerninger (opførsel over for andre), men motivet / det indre er vigtigst (profeterne).",
        ],
      },
      {
        id: "logion-13",
        number: 13,
        title: "Logion 13 — Hvem er Mesteren? (Den indre kilde)",
        subtitle: "Rejsens stadier, levende vand og kontakten med den indre lærer",
        image: "/assets/studies/logion-13-watercolor.jpg",
        hotspots: [
          {
            id: "l13-heaven",
            label: "Himmel",
            x: 50,
            y: 26,
            title: "Himmel — det uendelige over os",
            body: `• Det himmelske hvælver sig over det indre mødested, hvor kilden bryder frem.`,
          },
          {
            id: "l13-stages",
            label: "Hvor er du på rejsen?",
            x: 74,
            y: 22,
            title: "Hvem er Mesteren? — Hvor er du på rejsen?",
            body: `• Engel (Peter)
• Filosof (Matthæus)
• Kan ikke sættes ord på — den kontemplative vej (Thomas)`,
          },
          {
            id: "l13-spring",
            label: "Den indre kilde",
            x: 50,
            y: 51,
            title: "En kilde fra det indre strømmer op (levende vand)",
            body: `• En kilde fra det indre strømmer op som levende vand — og beruser.
• Smagt / erfaret Kristus — selv rørt vores indre kilde.
• Længerevirkende: beruset, ekstatisk — »sufisme«.`,
          },
          {
            id: "l13-teacher",
            label: "En indre lærer",
            x: 24,
            y: 63,
            title: "En indre lærer",
            body: `• Når vi træder ind på den ordløse, kontemplative vej, er Mesteren ikke længere blot udenfor, men strømmer som en indre lærer.`,
          },
          {
            id: "l13-conditions",
            label: "Jord & betingelser",
            x: 50,
            y: 76,
            title: "Hvordan kommer man i kontakt med den indre kilde / lærer?",
            body: `Betingelser:
• Åbenhed
• Følge med… (praksis) — adlyde (lytte dybt)
• Stilhed, åbne rum…
• Hemmeligt (personligt)
• Opmærksomhed`,
          },
        ],
        notes: [
          "Hvem er Mesteren? (Hvor er du på rejsen?): Engel · Filosof · Kan ikke sættes ord på (den kontemplative vej).",
          "Mellem himmel og jord strømmer en kilde fra det indre op som levende vand, der beruser — en indre lærer.",
          "Betingelser for kontakt med den indre kilde/lærer: åbenhed, følge med i praksis / adlyde (lytte dybt), stilhed og åbne rum, det hemmelige (personlige) og opmærksomhed.",
          "Længerevirkende frugt: at have smagt/erfaret Kristus og selv rørt vores indre kilde — beruset, ekstatisk (»sufisme«).",
        ],
      },
      {
        id: "logion-14",
        number: 14,
        title: "Logion 14 — Fra det ydre til det indre, en rejse",
        subtitle: "Åbenhed, rummelighed, frihed og helbredende nærvær",
        image: "/assets/studies/logion-14-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-14-15-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 14 & 15",
        hotspots: [
          {
            id: "l14-outer",
            label: "Ydre (»Se mig«)",
            x: 21,
            y: 22,
            title: "Det ydre — egoisme & arrogance",
            body: `• Ydre religiøsitet drevet af egoisme/arrogance:
  - Bøn, faste, almisser → »Se mig«`,
          },
          {
            id: "l14-openness",
            label: "1. Åbenhed",
            x: 47,
            y: 36,
            title: "Åbenhed & føde (underbevidstheden)",
            body: `• Føde (underbevidstheden): Løven · spise det, der er dødt · spise alt.
• Hvordan integrerer man det, man bliver budt på? Ved at begynde med åbenhed.`,
          },
          {
            id: "l14-spacious",
            label: "2. Rummelighed",
            x: 50,
            y: 52,
            title: "Rummelighed — den indre bevægelse",
            body: `• Den bugtede indre rejse gennem rummelighed, hvor modsætninger kan rummes uden modstand.`,
          },
          {
            id: "l14-freedom",
            label: "3. Frihed & tale",
            x: 73,
            y: 79,
            title: "Frihed — talen har betydning",
            body: `• Når rejsen går fra ydre præstation gennem åbenhed og rummelighed, opstår indre frihed.
• Talen har betydning — ordene udspringer af det indre.`,
          },
          {
            id: "l14-healing",
            label: "Indre rejse & helbrede",
            x: 80,
            y: 46,
            title: "Indre rejse (bevægelse = liv) & helbredelse",
            body: `• Cirkel: Åben → Modtagelig → Rummelig → Helbrede.
• Hvordan helbreder man andre på en indre rejse?
  - Nærvær
  - Åbenhed (stilhed)
  - 3 sek. stilhed, træk åndedrættet i hjertet (synkronisering)`,
          },
        ],
        notes: [
          "Fra det ydre (egoisme/arrogance i bøn, faste, almisser — »se mig«) til den indre rejse, hvor bevægelse = liv.",
          "Den indre vej snor sig gennem åbenhed → rummelighed → frihed, hvor talen får betydning.",
          "Føde (underbevidstheden): at integrere det, man bliver budt på (løven / spise alt).",
          "Helbredelse på den indre rejse (Åben → Modtagelig → Rummelig): nærvær, åbenhed (stilhed) og 3 sekunders stilhed med åndedrættet i hjertet (synkronisering).",
        ],
      },
      {
        id: "logion-15",
        number: 15,
        title: "Logion 15 — Synet af Gud (Proskynesis)",
        subtitle: "Igennem NU, hjertets øje og mødet med den Ufødte",
        image: "/assets/studies/logion-15-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-14-15-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 14 & 15",
        hotspots: [
          {
            id: "l15-mother",
            label: "Moderen & Sønnen (Fortid)",
            x: 24,
            y: 26,
            title: "Kilden — »Moderen« · Manifesteret · »Sønnen« (Kristus)",
            body: `• Kilden / »Moderen« → det manifesterede → »Sønnen« — Kristus.
• Forbundet med linjen fra fortid ind i nuet.`,
          },
          {
            id: "l15-now",
            label: "Igennem NU",
            x: 63,
            y: 38,
            title: "Synet af Gud — Igennem NU… udrustes vi til at se Gud",
            body: `• Lidelse & forundring.
• Det er igennem NU'et (det brændende nærvær), vi udrustes til at se Gud.`,
          },
          {
            id: "l15-father",
            label: "»Faderen« / Kilden (Fremtid)",
            x: 80,
            y: 66,
            title: "»Faderen« — Kilden & fremtid",
            body: `• »Faderen« — Kilden, som åbner sig mod fremtiden fra nuets brændende tærskel.`,
          },
          {
            id: "l15-heart-eye",
            label: "Hjertets øje",
            x: 37,
            y: 70,
            title: "Hjertets øje — Se den Ufødte",
            body: `• Med hjertets øje ser vi den Ufødte — til sidst? Eller NU?
• Forbindelsen til en større del af os.`,
          },
          {
            id: "l15-proskynesis",
            label: "Proskynesis",
            x: 34,
            y: 86,
            title: "Proskynesis (erfaring)",
            body: `• Større del af os i dyb ærefrygt og overgivelse (proskynesis — at kaste sig ned i tilbedelse i erfaringen af Guds nærvær).`,
          },
        ],
        notes: [
          "Synet af Gud gennem lidelse og forundring: »Igennem NU… udrustes vi til at se Gud«.",
          "Tids- og kildeakserne mødes i NU'et: Kilden / »Moderen« / det manifesterede / »Sønnen« (Kristus, fortid) ↔ »Faderen« / Kilden (fremtid).",
          "Hjertets øje retter sig mod at se den Ufødte (til sidst — eller NU?) og åbner for en større del af os.",
          "Erfaringen munder ud i Proskynesis — dyb, umiddelbar ærefrygt og tilbedelse.",
        ],
      },
    ],
  },
  "thomas-15-23": {
    summaryTitle: "Logion 16–21 sammenfattende",
    summaryPoints: [
      "Logion 16–17: Konflikt som redskab til vertikal reorientering mod Guds rige, viden ud over sanserne og forening af lavere og højere selv.",
      "Logion 18–19: Gnosis om begyndelsen og enden (Kilden / Imago Dei), Paradisets fem træer og stenene som »mysteriernes materielle porte«.",
      "Logion 20: Sennepsfrøet — fra det mest begrænsede i hjertets udspringsted til det grænseløse og umanifesterede (bevidsthedens niveau afgør betydningen).",
      "Logion 21: »The Field« — afkald, årvågenhed over husets sande skatte (liv, Helligånd, gnosis, kærlighed, lys) og Kairos (det rette øjeblik).",
    ],
    originalSketchUrl: "/assets/studies/logion-16-17-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 16 & 17",
    cards: [
      {
        id: "logion-16",
        number: 16,
        title: "Logion 16 — Konflikt, vertikal reorientering & indre kosmos",
        subtitle: "13/8 · At være i verden uden at blive dikteret af den",
        image: "/assets/studies/logion-16-watercolor.jpg",
        hotspots: [
          {
            id: "l16-ego",
            label: "Ego & stabilitet",
            x: 22,
            y: 40,
            title: "Ego'ets kasse — stabilitet & bekvemmelighed",
            body: `• Isoleret · anderledes · adskilt.
• Stabilitet / ego bygget på bekvemmelighed, magt og fornøjelser.`,
          },
          {
            id: "l16-chaos",
            label: "Kaos som redskab",
            x: 33,
            y: 42,
            title: "Kaos bliver et redskab (sværd, ild & gnosis)",
            body: `• Udvide grænser · bryde bånd · gnosis.
• Gennem ild og uro sprænges de gamle rammer, så kaos bliver et redskab til opvågning.`,
          },
          {
            id: "l16-vertical",
            label: "Vertikal reorientering",
            x: 50,
            y: 26,
            title: "Reorientering — det vertikale (»Guds rige«)",
            body: `• Blikket rettes opad mod den vertikale akse: Guds rige.
• Nye værdier træder i stedet for ubevidste ydre krav.`,
          },
          {
            id: "l16-layers",
            label: "Lag i dit indre kosmos",
            x: 76,
            y: 76,
            title: "Lag i dit indre kosmos (forventninger & scripts)",
            body: `• Seks lag indefra og ud: Ego → Husstand → Familie → Samfund → Nation → Jorden.
• Integrerer energien fra disse sfærer (fra det indre, gennem ild).`,
          },
          {
            id: "l16-wisdom",
            label: "Visdom & hverdag (13/8)",
            x: 22,
            y: 77,
            title: "Visdom (skelneevne) & mål i hverdagen (den 13/8)",
            body: `• Visdom (skelneevne): Viden · Dømmekraft · Kamp-aktion.
• Arbejde + samfund: Gennemsku hvad der er ubevidste mønstre fra.
• Du handler ikke for at tilfredsstille ydre krav, men indre sandhed.
• Mål: At være i verden uden at blive dikteret af den.`,
          },
        ],
        notes: [
          "Ego'ets stabilitet (bekvemmelighed, magt, fornøjelser) holder os isolerede og adskilte.",
          "Kaos bliver et redskab (udvide grænser, bryde bånd, gnosis) til vertikal reorientering mod »Guds rige« og nye værdier.",
          "De seks lag i dit indre kosmos (Ego → Husstand → Familie → Samfund → Nation → Jorden) rummer forventninger og scripts, hvis energi integreres fra det indre.",
          "Visdom (skelneevne = viden, dømmekraft, kamp-aktion): at gennemskue ubevidste mønstre og være i verden uden at blive dikteret af den.",
        ],
      },
      {
        id: "logion-17",
        number: 17,
        title: "Logion 17 — Viden ud over sanserne",
        subtitle: "Højere selv, sjælens sfærer og guiden der dukker op",
        image: "/assets/studies/logion-17-watercolor.jpg",
        hotspots: [
          {
            id: "l17-higher",
            label: "Højere selv & sfærer",
            x: 50,
            y: 24,
            title: "Højere selv · Sfærer · Guds rige",
            body: `• Viden ud over sanserne: højere sfærer og Guds rige åbner sig over det sanselige.`,
          },
          {
            id: "l17-soul",
            label: "Til rådighed for sjælen",
            x: 21,
            y: 67,
            title: "Det er til rådighed for sjælen",
            body: `• Det, øjet ikke har set og øret ikke har hørt, er til rådighed for sjælen gennem hjertet.`,
          },
          {
            id: "l17-one",
            label: "Når du er blevet én",
            x: 50,
            y: 75,
            title: "Lavere selv → »Når du er blevet én«",
            body: `• Når lavere og højere selv forenes og du er blevet én, åbnes det indre syn.`,
          },
          {
            id: "l17-past",
            label: "Sjælens fortid",
            x: 66,
            y: 42,
            title: "Forstår sin fortid som sjæl",
            body: `• Fra dette højere perspektiv forstår man sin egen historie og fortid som sjæl.`,
          },
          {
            id: "l17-guide",
            label: "Reorientering & Guide",
            x: 80,
            y: 67,
            title: "Reorientering — (Guide) dukker op",
            body: `• Gennem reorientering dukker en indre guide op og leder vejen videre.`,
          },
        ],
        notes: [
          "Viden ud over sanserne åbner for højere sfærer, højere selv og Guds rige.",
          "Alt dette er til rådighed for sjælen, »når du er blevet én« (forening af lavere og højere selv).",
          "Man begynder at forstå sin fortid som sjæl.",
          "Gennem reorientering dukker en guide op.",
        ],
      },
      {
        id: "logion-18",
        number: 18,
        title: "Logion 18 — Begyndelsen, Kilden & ikke smage døden",
        subtitle: "Gnosis om oprindelse og enden, Imago Dei og reorientering gennem konflikt",
        image: "/assets/studies/logion-18-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-18-19-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 18 & 19",
        hotspots: [
          {
            id: "l18-source",
            label: "Kilde (kredsløbet)",
            x: 30,
            y: 33,
            title: "Kilden — hvor begyndelsen er, der vil enden være",
            body: `• Kredsløbet vender tilbage til Kilden.
• Den, der står i begyndelsen, kender også enden.`,
          },
          {
            id: "l18-reorient",
            label: "Reorientering & Imago Dei",
            x: 60,
            y: 26,
            title: "Reorientering · Imago Dei · Logion 1",
            body: `• Gnosis om oprindelse og enden.
• Forbundet med Logion 1: »ikke smage døden«.
• Reorientering mod Imago Dei (Guds billede).`,
          },
          {
            id: "l18-conflict",
            label: "Krig · Sværd · Konflikt",
            x: 82,
            y: 55,
            title: "Krig · Sværd · Konflikt",
            body: `• Ydre og indre konflikt, krig og sværd fungerer som modstand, der driver cirklen tilbage mod reorientering og Kilden.`,
          },
          {
            id: "l18-questions",
            label: "Spørgsmål om begyndelsen",
            x: 21,
            y: 77,
            title: "Spørgsmål om begyndelsen",
            body: `• Forbundet med astrologi?
• Fra Gud af Gud, skabt.
• Forskel fra begyndelse til enden?
  - Gnosis
  - Kærlighed`,
          },
        ],
        notes: [
          "Gnosis om oprindelse og enden knytter sig til Logion 1: den, der står i begyndelsen (Kilden), skal »ikke smage døden«.",
          "Gennem krig, sværd og konflikt opstår reorientering mod Imago Dei.",
          "Spørgsmål om begyndelsen: forbundet med astrologi? »Fra Gud af Gud, skabt« — forskellen mellem begyndelsen og enden er gnosis og kærlighed.",
        ],
      },
      {
        id: "logion-19",
        number: 19,
        title: "Logion 19 — Riget, Paradis & mysteriernes materielle porte",
        subtitle: "Åndelig genesis, de 5 træer, stenene og materialiseringens tal (4–8)",
        image: "/assets/studies/logion-19-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-18-19-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 18 & 19",
        hotspots: [
          {
            id: "l19-genesis",
            label: "Åndelige Genesis",
            x: 50,
            y: 12,
            title: "Åndelige Genesis & Dimensioner",
            body: `• Riget udfolder sig på tværs af højere dimensioner over tiden.
• Opmærksomhed mod dimensioner — ikke-jordiske virkeligheder.`,
          },
          {
            id: "l19-paradise",
            label: "Paradis (de 5 træer)",
            x: 50,
            y: 50,
            title: "Paradis & Tiden — de fem uforanderlige træer",
            body: `• Inde i tidens cirkel hviler Paradis med fem symboler/træer.
• Vi vælger selv vores Herre.`,
          },
          {
            id: "l19-blessed",
            label: "Begyndelsen → Velsignet",
            x: 42,
            y: 38,
            title: "Begyndelsen → Velsignet (Epifani)",
            body: `• Begyndelsen:
  1) Forstår oprindelsen
  2) Lever fra det standpunkt
• Velsignet:
  - Objekter i tid/rum kan komme til tjeneste, epifani
  - Få visioner om det usete
  - Opmærksomhed mod dimensioner (ikke-jordiske virkeligheder)`,
          },
          {
            id: "l19-stone",
            label: "Fysisk manifestation (Sten)",
            x: 50,
            y: 84,
            title: "Fysisk manifestation — Sten (»mysteriernes materielle porte«)",
            body: `• Levende entiteter der får alt til at manifestere sig — grundlaget for al eksistens.
• Lytter — »tager det ind«: vi ser det guddommelige budskab åbenbaret til os.
• Stenene som »mysteriernes materielle porte«.`
          },
          {
            id: "l19-tarot",
            label: "Tarot-tal 4–8 (Materialisering)",
            x: 80,
            y: 77,
            title: "Tarot-tal / Sefirot — Starten på materialisering",
            body: `• 4 (Chesed) — Jupiter □: Tingene bliver lagt fast, første form
• 5 (Gevurah) — Mars: Bevægelse til støtte for stoffet, storm
• 6 (Tiferet) — Solen: Balance, bevidsthed, forbindelse mellem ydre og indre
• 7 (Netzach) — Venus: Følelsernes vold, nedbrydning
• 8 (Hod) — Merkur: Tanker, målrettethed`,
          },
        ],
        notes: [
          "Åndelig genesis & dimensioner: Riget og Paradis (de 5 træer) hviler i og over tiden; vi vælger selv vores Herre.",
          "At forstå oprindelsen og leve fra det standpunkt gør os velsignede: objekter i tid/rum bliver til tjeneste og epifani, og man får visioner om det usete.",
          "Fysisk manifestation (Sten): levende entiteter der bærer al eksistens — når vi lytter og tager det ind, bliver de »mysteriernes materielle porte«.",
          "Starten på materialisering (tal 4–8): 4 Chesed (Jupiter, første form) · 5 Gevurah (Mars, storm/bevægelse) · 6 Tiferet (Solen, balance/bevidsthed) · 7 Netzach (Venus, følelser/nedbrydning) · 8 Hod (Merkur, tanker/målrettethed).",
        ],
      },
      {
        id: "logion-20",
        number: 20,
        title: "Logion 20 — Sennepsfrøet: fra det begrænsede til det grænseløse",
        subtitle: "Hjertets udspringsted, forestillingens vækst og bevidsthedens skala",
        image: "/assets/studies/logion-20-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-20-21-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 20 & 21",
        hotspots: [
          {
            id: "l20-boundless",
            label: "Det grænseløse",
            x: 60,
            y: 14,
            title: "Det grænseløse & Det umanifesterede",
            body: `• Trækronen strækker sig ind i det grænseløse og det umanifesterede — over det synlige.`,
          },
          {
            id: "l20-growth",
            label: "Vækst (Ånden) & Dimensioner",
            x: 61,
            y: 38,
            title: "Det manifesterede — Vækst (Ånden) & Flatland",
            body: `• Fra det mest begrænsede (frøet) vokser Ånden gennem nye dimensioner (væsner / »Flatland«) ind i det manifesterede.`,
          },
          {
            id: "l20-seed",
            label: "Sædekorn & jordbund",
            x: 19,
            y: 57,
            title: "Sædekorn sås — at berede jordbunden",
            body: `• Øjeblikket, hvor en forestilling / antagelse antages at være virkelig.
• Høst: hvordan forestillingen materialiserer sig i verden.
• Berede jordbunden → Vækst.`,
          },
          {
            id: "l20-heart",
            label: "Hjertet & Rødderne",
            x: 47,
            y: 73,
            title: "Udspringsted: Hjertet & Rødderne (Kilden)",
            body: `• Rødderne forankret i Kilden og det manifesterede.
• Hjertet er selve udspringstedet for væksten.`,
          },
          {
            id: "l20-center",
            label: "Personligt ↔ Kosmisk",
            x: 61,
            y: 89,
            title: "Indre midtpunkt & Neville Goddard (Seedtime and Harvest)",
            body: `• Indre midtpunkt: Personligt ↔ Kosmisk.
• Neville Goddard: »At every moment in time, man stands upon the eternal scale of meaning. The significance of an object or event for the individual is a direct index to the level of his consciousness.«`,
          },
        ],
        notes: [
          "Fra det mest begrænsede (sædekornet) vokser Ånden op gennem dimensioner (»Flatland«) mod det grænseløse og umanifesterede.",
          "Øjeblikket hvor en forestilling/antagelse antages som virkelig: vi bereder jordbunden, og høsten viser hvordan forestillingen materialiserer sig i verden.",
          "Rødderne hviler i Kilden, med hjertet som udspringsted og det indre midtpunkt mellem det personlige og det kosmiske.",
          "Neville Goddard (Seedtime and Harvest): Betydningen af et objekt eller en begivenhed for mennesket er et direkte indeks på dets bevidsthedsniveau.",
        ],
      },
      {
        id: "logion-21",
        number: 21,
        title: "Logion 21 — »The Field«: årvågenhed, afkald & Kairos",
        subtitle: "At give marken tilbage, beskytte husets indre skatte og gribe det rette øjeblik",
        image: "/assets/studies/logion-21-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-20-21-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 20 & 21",
        hotspots: [
          {
            id: "l21-field",
            label: "»The Field« & Afkald",
            x: 22,
            y: 53,
            title: "»Herrer« · Nøgne · Afkald (Kosmos)",
            body: `• »Herrer« — »Døden«? »Erkendelse«?
• Giver jorden tilbage: nøgne, afkald i Kosmos.
• Vær vågen og på vagt · berede jorden.`,
          },
          {
            id: "l21-thieves",
            label: "Stjæle ubemærket",
            x: 55,
            y: 40,
            title: "Kriminelle væsner — stjæle ubemærket",
            body: `• Ubevidste kræfter eller forstyrrelser, der kan bryde ind og stjæle ubemærket, hvis vi ikke er årvågne.`,
          },
          {
            id: "l21-house",
            label: "Huset & Ejendele",
            x: 50,
            y: 52,
            title: "Huset & ejendele — hvordan beskytter vi os?",
            body: `• Vær vågen og på vagt om dit indre hus, så intet væsentligt går tabt.`,
          },
          {
            id: "l21-kairos",
            label: "Kairos (rette øjeblik)",
            x: 80,
            y: 58,
            title: "Kairos — det rette øjeblik i tiden",
            body: `• Når frugten er moden, kommer man hurtigt med seglen — Kairos: det rette, modne øjeblik i tiden.`,
          },
          {
            id: "l21-lamp",
            label: "Lampe, olie & skatte",
            x: 50,
            y: 82,
            title: "Hvad er det vigtigste, jeg er i besiddelse af? (Lampe & olie)",
            body: `• Liv / Kraft
• Helligånd (Spiritus)
• Gnosis
• Kærlighed — Vilje (drivkraft)
• Lys
• Symbol: Lampe & olie`,
          },
        ],
        notes: [
          "»The Field«: Når markens »herrer« (døden? erkendelse?) kommer, giver børnene jorden tilbage — nøgne i afkald.",
          "Vær vågen og på vagt, og bered jorden, så »kriminelle væsner« ikke stjæler ubemærket fra dit hus og dine ejendele.",
          "Kairos: det rette, modne øjeblik i tiden, hvor frugten høstes med seglen.",
          "Det vigtigste jeg er i besiddelse af (lampe & olie): Liv/Kraft, Helligånd (Spiritus), Gnosis, Kærlighed/Vilje (drivkraft) og Lys.",
        ],
      },
    ],
  },
  "thomas-24-36": {
    summaryTitle: "Logion 24–34 sammenfattende (lys-logia 24–36)",
    summaryPoints: [
      "Logion 24–27: Et lys-væsen (»Topos«), beskytte næsten som dig selv, rense dit syn, sjæleføde og sabbatshvilen (kenosis).",
      "Logion 28–30: Metanoia og at stå vertikalt, inkarnation som åben »tjener« (wuwei), og Monachus i den treenige guddommelige dans (»JEG … ER«).",
      "Logion 31–34 (Udsende visdom): At gennemskue indre blokeringer og hele andre (31), hjertet som en beskyttet by på toppen over indsatte programmer (32), at modtage det indre lys og tale fra tagene (33), og barmhjertighed/nåde med hjertets øjne over blinde vinkler (34).",
    ],
    originalSketchUrl: "/assets/studies/logion-24-27-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 24–27",
    cards: [
      {
        id: "logion-24",
        number: 24,
        title: "Logion 24 — Et lys-væsen (»Topos«)",
        subtitle: "Logion 24 + 12 logia = 36 · Handler om hvordan vi er lys",
        image: "/assets/studies/logion-24-watercolor.jpg",
        hotspots: [
          {
            id: "l24-topos",
            label: "»Topos« (indvendigt)",
            x: 54,
            y: 67,
            title: "»Topos« — det sted Jesus er indvendigt",
            body: `• »Topos«: det indre sted, hvor Jesus er — dér lyset skinner ud fra.`,
          },
          {
            id: "l24-being",
            label: "Et lys-væsen",
            x: 50,
            y: 26,
            title: "Et lys-væsen — vores ultimative endemål",
            body: `• At blive et lys-væsen er vores ultimative endemål.
• Logion 24 indleder serien på 12 logia frem til Logion 36 om, hvordan vi er og udsender lys.`,
          },
          {
            id: "l24-darkness",
            label: "Mørke (indre tilstand)",
            x: 16,
            y: 60,
            title: "Mørke — en indre tilstand",
            body: `• Mørke er ikke blot noget ydre, men en indre tilstand — dér hvor lyset endnu ikke får lov at skinne igennem.`,
          },
          {
            id: "l24-surroundings",
            label: "Oplyser omgivelserne",
            x: 82,
            y: 54,
            title: "Der hvor Jesus er — oplyser omgivelserne",
            body: `• Når lyset skinner ud indefra, oplyser det naturligt hele omgivelserne omkring os.`,
          },
          {
            id: "l24-fruit",
            label: "Åndens frugt",
            x: 31,
            y: 84,
            title: "Åndens frugt",
            body: `• Det udstrålende lys viser sig konkret som Åndens frugt i verden.`,
          },
        ],
        notes: [
          "Logion 24 + 12 logia = 36: Hele sektionen handler om, hvordan vi er lys.",
          "»Topos« er det indre sted, hvor Jesus er — og derfra skinner lyset ud og oplyser omgivelserne.",
          "Mørke er en indre tilstand; lyset bærer Åndens frugt.",
          "Vores ultimative endemål: at blive et lys-væsen.",
        ],
      },
      {
        id: "logion-25-27",
        number: "25–27",
        title: "Logion 25, 26 & 27 — Beskytte, rense sit syn & Sabbatshvilen",
        subtitle: "»Næsten er dig«, at fjerne fordomme, sjæleføde og kenosis",
        image: "/assets/studies/logion-25-27-watercolor.jpg",
        hotspots: [
          {
            id: "l25-neighbor",
            label: "25: »Næsten er dig«",
            x: 20,
            y: 55,
            title: "Logion 25 — Du ser en fare: Beskytte (»Næsten er dig«)",
            body: `• Du ser en fare → reager »hurtigt« for at beskytte.
• »Næsten er dig« — at våge over sin bror som over sin egen øjesten og sjæl.`,
          },
          {
            id: "l26-vision",
            label: "26: Rens dit syn",
            x: 50,
            y: 42,
            title: "Logion 26 — Hvad ser du? Rens dit syn",
            body: `• Projekterer du ud?
• Fordom & forudindtagethed → Fjern det!
• Rens dit syn — fyld det ikke med programmeret bras.`,
          },
          {
            id: "l27-soulfood",
            label: "27: Sjæleføde (5 kilder)",
            x: 81,
            y: 31,
            title: "Logion 27 — Sjæleføde (5 nærende kilder)",
            body: `1) Menneskeligt fællesskab
2) Kærlighed
3) Skønhed
4) Kunst
5) Styrkende samtaler`,
          },
          {
            id: "l27-sabbath",
            label: "27: Sabbatshvilen & Kenosis",
            x: 81,
            y: 61,
            title: "Falske selv (kosmos) vs. Sabbatshvilen (Guds rige)",
            body: `• Falske selv (eksisterer i kosmos / »mad«): Succes · Selvhævdende · Aktivitet (fyld ikke sindet med programmeret bras).
• Sabbatshvilen & Guds rige:
  - Væren
  - Kontemplation
  - Ikke aktion
  - Kenosis (selvudtømmelse)`,
          },
          {
            id: "l27-pureheart",
            label: "27: Se Faderen (Sande selv)",
            x: 81,
            y: 76,
            title: "Se Faderen — rene af hjertet (Sande selv)",
            body: `• Gennem faste fra verdens »programmerede bras« og ind i sabbatshvilen åbnes det rene hjerte: at se Faderen fra det sande selv.`,
          },
        ],
        notes: [
          "Logion 25: Du ser en fare → beskyt hurtigt, for »næsten er dig«.",
          "Logion 26: Hvad ser du? Projekterer du ud? Fjern fordom og forudindtagethed — rens dit syn og fyld det ikke med programmeret bras.",
          "Logion 27 — Sjæleføde: (1) menneskeligt fællesskab, (2) kærlighed, (3) skønhed, (4) kunst og (5) styrkende samtaler.",
          "Logion 27 — Sabbatshvilen: Fra falske selv (succes, selvhævdende aktivitet) ind i Guds rige og det sande selv (væren, kontemplation, ikke-aktion, kenosis) → »Se Faderen — rene af hjertet«.",
        ],
      },
      {
        id: "logion-28",
        number: 28,
        title: "Logion 28 — Denne verdens vin, Metanoia & at stå vertikalt",
        subtitle: "Fra beruselse og liggende ego til det sande selv, der kanaliserer guddommelig energi",
        image: "/assets/studies/logion-28-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-28-30-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 28–30",
        hotspots: [
          {
            id: "l28-wine",
            label: "Denne verdens vin",
            x: 20,
            y: 32,
            title: "Denne verdens vin — blind & beruset (vs. faste / vågen)",
            body: `• Overgang fra Logion 27: Faste · åbne · vågen ↔ blind & beruset.
• Denne verdens vin:
  - Ambitioner
  - Fornøjelser
  - Fulde af os selv
  - Længsler`,
          },
          {
            id: "l28-ego",
            label: "Liggende ego",
            x: 50,
            y: 48,
            title: "Ego (horisontalt / liggende)",
            body: `• Beruset af verdens vin ligger egoet passivt i det horisontale plan, før opvågningen (metanoia) sker.`,
          },
          {
            id: "l28-metanoia",
            label: "Metanoia & Sande selv",
            x: 79,
            y: 30,
            title: "Metanoia — Står vertikalt (Sande selv · Fulde af Gud)",
            body: `• Metanoia (sindelagsændring): at rejse sig og stå vertikalt.
• Sande selv — fulde af Gud.
• Frie, fulde, tilfredse.`,
          },
          {
            id: "l28-heart",
            label: "Inderste af mennesket",
            x: 79,
            y: 50,
            title: "Inderste af mennesket (Hjertet)",
            body: `• Forvandlingen udspringer fra det inderste af mennesket — hjertet.`,
          },
          {
            id: "l28-channel",
            label: "Kanalisér energi ud",
            x: 50,
            y: 78,
            title: "Kanalisér guddommelig energi ud",
            body: `• Når vi står vertikalt i det sande selv og er fyldt af Gud, strømmer lyset igennem os og kanaliserer guddommelig energi ud i verden.`,
          },
        ],
        notes: [
          "Overgang fra Logion 27 (faste, åbne, vågen) til Logion 28: »Denne verdens vin« gør os blinde og berusede (ambitioner, fornøjelser, fulde af os selv, længsler).",
          "Fra det liggende, horisontale ego rejser vi os gennem Metanoia til at stå vertikalt i det sande selv — fulde af Gud, frie, fulde og tilfredse.",
          "Fra det inderste af mennesket (hjertet) bliver vores opgave at kanalisere guddommelig energi ud.",
        ],
      },
      {
        id: "logion-29",
        number: 29,
        title: "Logion 29 — Inkarnation: Ånd, Legeme & Wuwei",
        subtitle: "At stå vertikalt som en åben, modtagelig »tjener« ledet af Ånden",
        image: "/assets/studies/logion-29-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-28-30-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 28–30",
        hotspots: [
          {
            id: "l29-spirit",
            label: "Ånd",
            x: 50,
            y: 24,
            title: "Ånd — det himmelske hvælv",
            body: `• Ånden hvælver sig over legemet i inkarnationens under.`,
          },
          {
            id: "l29-servant",
            label: "»Tjener«",
            x: 23,
            y: 50,
            title: "»Tjener« — relationen mellem Ånd og Legeme",
            body: `• Mellem Ånd og Legeme opstår tjener-stillingen: det fysiske bliver et redskab og en beholder for Ånden.`,
          },
          {
            id: "l29-wuwei",
            label: "Står vertikalt & Wuwei",
            x: 50,
            y: 54,
            title: "Står vertikalt — »Modtagelig«, åben & Wuwei",
            body: `• Står vertikalt i mødet mellem Ånd og Legeme.
• »Modtagelig«, åben.
• »Lade sig lede af Ånden« — Wuwei.`,
          },
          {
            id: "l29-body",
            label: "Legeme (Inkarnation)",
            x: 50,
            y: 79,
            title: "Legeme — Inkarnation",
            body: `• Inkarnation: det store under, at så stor rigdom (Ånden) tager bolig i legemets skål.`,
          },
        ],
        notes: [
          "Inkarnation: Mennesket står vertikalt i spændingsfeltet mellem Ånd (himmelkuppel) og Legeme (jordskål).",
          "Forholdet mellem Ånd og Legeme er »tjener«: modtagelig og åben.",
          "Praksis: »Lade sig lede af Ånden« — Wuwei.",
        ],
      },
      {
        id: "logion-30",
        number: 30,
        title: "Logion 30 — Monachus, Guddommelig dans & »JEG … ER«",
        subtitle: "Monad, Dyad, Triad — relationel forbindelse i Treenigheden",
        image: "/assets/studies/logion-30-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-28-30-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 28–30",
        hotspots: [
          {
            id: "l30-monachus",
            label: "Monachus (centrum)",
            x: 50,
            y: 50,
            title: "Monachus — den ene i relationens midte",
            body: `• Monachus (den ene / samlede) står ikke isoleret, men midt i en levende relationel forbindelse.`,
          },
          {
            id: "l30-father",
            label: "Faderen (Monad)",
            x: 64,
            y: 23,
            title: "Faderen — Monad (1)",
            body: `• Monad: den udelelige enhed og kilde — Faderen.`,
          },
          {
            id: "l30-son",
            label: "Sønnen (2 Dyad)",
            x: 70,
            y: 70,
            title: "Sønnen — 2 Dyad",
            body: `• Dyad (2): relationens og manifestationens bevægelse — Sønnen.`,
          },
          {
            id: "l30-spirit",
            label: "Helligånd (Triad)",
            x: 30,
            y: 70,
            title: "Helligånd — Triad (3)",
            body: `• Triad (3): den levende kærligheds- og forbindelseskraft — Helligånden.`,
          },
          {
            id: "l30-iam",
            label: "»JEG … ER« & Guddommelig dans",
            x: 12,
            y: 50,
            title: "»JEG … ER« — Guddommelig dans (relationel forbindelse)",
            body: `• Gennem hele kredsløbet klinger »JEG … ER« som en relation.
• Guddommelig dans — relationel forbindelse mellem Faderen, Sønnen, Helligånden og mennesket (Monachus).`,
          },
        ],
        notes: [
          "Monachus står i midten af den treenige bevægelse: Faderen (Monad), Sønnen (2 Dyad) og Helligånd (Triad).",
          "Tværs gennem cirklen løber relationen »JEG … ER«.",
          "Kernen i Logion 30: Guddommelig dans — en levende, relationel forbindelse.",
        ],
      },
      {
        id: "logion-31-32",
        number: "31–32",
        title: "Logion 31 & 32 — Healer, Udsende visdom & By på toppen",
        subtitle: "Indre blokeringer og projektioner (31) samt hjertet som beskyttet fæstning over indsatte programmer (32)",
        image: "/assets/studies/logion-31-32-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-31-34-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 31–34",
        hotspots: [
          {
            id: "l31-mirror",
            label: "31: Projektion & blokering",
            x: 15,
            y: 49,
            title: "Logion 31 — Findes hindringen i os selv?",
            body: `• Er de virkelig en hindring, eller findes hindringen i os selv?
• Vi projicerer ud på andre.
• Indre blokering? Et såret minde?`,
          },
          {
            id: "l31-healer",
            label: "31: Healer (lilla bro)",
            x: 33,
            y: 52,
            title: "Healer — broen til visdom",
            body: `• Få andre til at tro på sig selv
• Skabe nysgerrighed
• Åbne for alternative synsvinkler`,
          },
          {
            id: "l31-wisdom",
            label: "Udsende visdom",
            x: 50,
            y: 52,
            title: "Udsende visdom (sidens centrum)",
            body: `• Det lysende centrum, som både Logion 31, 32, 33 og 34 udspringer fra og peger ind imod: at udsende visdom og lys i verden.`,
          },
          {
            id: "l32-city",
            label: "32: By på toppen (Hjertet)",
            x: 77,
            y: 34,
            title: "Logion 32 — By på toppen: Hjertet skal beskyttes",
            body: `• Synlig · Transcendens · Fæstning.
• By på toppen — hjertet skal beskyttes og holdes højt og klart.`,
          },
          {
            id: "l32-programs",
            label: "32: Indsatte programmer",
            x: 77,
            y: 56,
            title: "Kræfter, kosmos & indsatte programmer",
            body: `• Under bjerget virker kræfter og kosmos — samt indsatte programmer fra:
  - Barndom
  - Socialisering
  - Samfund`,
          },
        ],
        notes: [
          "Logion 31: Er andre virkelig en hindring, eller ligger hindringen i os selv (projektioner, indre blokering, et såret minde)?",
          "Healer-vejen: Få andre til at tro på sig selv, skabe nysgerrighed og åbne for alternative synsvinkler → Udsende visdom.",
          "Logion 32: By på toppen — synlig fæstning og transcendens, hvor hjertet skal beskyttes.",
          "Under bjerget virker kosmos' kræfter og indsatte programmer fra barndom, socialisering og samfund.",
        ],
      },
      {
        id: "logion-33-34",
        number: "33–34",
        title: "Logion 33 & 34 — Indre lys, Barmhjertighed & Hjertets øjne",
        subtitle: "At modtage det indre lys og tale fra tagene (33) samt nåde og blinde vinkler (34)",
        image: "/assets/studies/logion-33-34-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-31-34-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 31–34",
        hotspots: [
          {
            id: "l33-conditions",
            label: "33: Betingelser",
            x: 66,
            y: 35,
            title: "Logion 33 — Betingelser for at tale fra tagene",
            body: `• Indre styrke
• Højere transcendens
• Indre lytning`,
          },
          {
            id: "l33-light",
            label: "33: Modtage det indre lys",
            x: 82,
            y: 33,
            title: "Modtage det indre lys & lysestagen",
            body: `• At modtage det indre lys og sætte det højt på lysestagen, så det ikke gemmes bort, men lyser frit for alle.`,
          },
          {
            id: "l34-mercy",
            label: "34: Blindhed & Barmhjertighed",
            x: 32,
            y: 38,
            title: "Logion 34 — Blindhed, drukkenskab & Barmhjertighed",
            body: `• Blindhed og drukkenskab fører mod gruben.
• Barmhjertighed & nåde: Vi kan blive nødt til at gribe ind.`,
          },
          {
            id: "l34-blindspots",
            label: "34: Hvor meget ser vi selv?",
            x: 33,
            y: 61,
            title: "Hvor meget ser vi selv?",
            body: `• Blinde vinkler
• Skyggesider
• Automatiske reaktioner`,
          },
          {
            id: "l34-hearteyes",
            label: "34: Hjertets øjne",
            x: 33,
            y: 74,
            title: "Hjertets øjne?",
            body: `• Vejen ud af blindhed, skyggesider og automatiske reaktioner er at vågne til at se med hjertets øjne.`,
          },
        ],
        notes: [
          "Logion 33 — Betingelser for at modtage det indre lys og tale fra tagene: indre styrke, højere transcendens og indre lytning.",
          "Logion 34: Blindhed og drukkenskab fører mod gruben — barmhjertighed og nåde betyder, at vi kan blive nødt til at gribe ind.",
          "Selvransagelse: Hvor meget ser vi selv? (Blinde vinkler, skyggesider, automatiske reaktioner).",
          "Nøglespørgsmål: Ser vi med hjertets øjne?",
        ],
      },
    ],
  },
};
