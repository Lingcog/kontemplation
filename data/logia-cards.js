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

  "thomas-35-40": {
    summaryTitle: "Sammenfatning — Ego, selverkendelse & nøglen til den indre rejse (Logia 35–40)",
    summaryPoints: [
      "Logion 35: At binde ondskabens hånd med en kæde — modstand genererer energi og tvinger os til vågen aktion.",
      "Logion 36–37: Folks meninger danner en ydre skal (ego) omkring Selvet — gennem ærligt blik uden skyld og skam træder vi på ego og ser os selv spejlet i Kristi billede.",
      "Logion 38: En naturlig cyklus af tilbagevending og afstand — netop afstanden får os til at søge nær.",
      "Logion 39–40: Nøglen ligger skjult bag ydre exoterisk religion og ritualer; vi får fat på den gennem non-dualiteten mellem Duen (åbent kærligt syn) og Slangen (jordbundet vågenhed) og slår dybe rødder i Centrum på den esoteriske indre rejse.",
    ],
    originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
    cards: [
      {
        id: "logion-35",
        number: 35,
        title: "Logion 35 — At binde ondskabens hånd",
        subtitle: "Kæde, modstand der genererer energi og kaldet til aktion",
        image: "/assets/studies/logion-35-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l35-chain",
            label: "Binde → Kæde",
            x: 28,
            y: 58,
            title: "Binde → Kæde",
            body: `• Før man kan træde ind i den stærkes hus, må man først binde hans hænder.
• Kæden fastholder og afgrænser den destruktive kraft, så den ikke længere styrer ubevidst.`,
          },
          {
            id: "l35-hand",
            label: "Ondskabens hånd",
            x: 50,
            y: 63,
            title: "Ondskabens hånd",
            body: `• Den indre eller ydre modkraft, som må konfronteres direkte og bindes bevidst.`,
          },
          {
            id: "l35-energy",
            label: "Modstand = Genererer energi",
            x: 47,
            y: 34,
            title: "Modstand = Genererer energi",
            body: `• Friktionen og modstanden er ikke spildt — den genererer energi og gnister, som vækker os.`,
          },
          {
            id: "l35-action",
            label: "Tvinger os til aktion",
            x: 50,
            y: 84,
            title: "Tvinger os til aktion",
            body: `• Modstanden tvinger os ud af passivitet og ind i bevidst, målrettet handling.`,
          },
        ],
        notes: [
          "Ondskabens hånd må bindes med en kæde.",
          "Modstand = genererer energi.",
          "Modstanden tvinger os til aktion.",
        ],
      },
      {
        id: "logion-36",
        number: 36,
        title: "Logion 36 — Egoets skal & Selvets indre kerne",
        subtitle: "Folks meninger, programmer og friheden fra bekymring om ydre klæder",
        image: "/assets/studies/logion-36-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l36-opinions",
            label: "Folks meninger",
            x: 18,
            y: 51,
            title: "Folks meninger (ydre påvirkning)",
            body: `• Omgivelsernes forventninger og meninger rammer os udefra og præger os.
• Vi må være vågne for, hvordan vi styres af programmer.`,
          },
          {
            id: "l36-shell",
            label: "Ydre skal — Ego",
            x: 47,
            y: 49,
            title: "Danner en ydre skal — Ego",
            body: `• Folks meninger danner en ydre skal (egoet), som lægger sig uden om vores sande væsen.
• Vi skal have styr på ego og gennemskue de automatiske programmer.`,
          },
          {
            id: "l36-self",
            label: "Selvet (kernen)",
            x: 68,
            y: 50,
            title: "Selvet — den indre kerne",
            body: `• Dybt inde bag egoets skal hviler Selvet — upåvirket af ydre masker og roller.`,
          },
          {
            id: "l36-clothes",
            label: "»Vær ikke bange hvad tøj du skal tage på«",
            x: 78,
            y: 32,
            title: "»Vær ikke bange hvad tøj du skal tage på«",
            body: `• Tøjet symboliserer de ydre roller og ego-beklædninger, vi tager på for at passe ind.
• Frihed begynder, når vi slipper bekymringen om facaden og lever fra Selvet.`,
          },
        ],
        notes: [
          "Folks meninger danner en ydre skal — egoet — omkring Selvet.",
          "»Vær ikke bange hvad tøj du skal tage på«.",
          "Vi skal have styr på ego og være vågne for, hvordan vi styres af programmer.",
        ],
      },
      {
        id: "logion-37",
        number: 37,
        title: "Logion 37 — Selv-erkendelse & Kristi billede",
        subtitle: "At træde på ego, aflægge skyld og skam og møde spejlingen med ærligt blik",
        image: "/assets/studies/logion-37-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l37-ego",
            label: "Træde på ego · Aflægge skyld & skam",
            x: 22,
            y: 83,
            title: "Træde på ego — aflægge skyld og skam",
            body: `• At klæde sig af og træde på sine klæder = at træde på egoet.
• At aflægge skyld og skam, så man kan se sig selv med et ærligt blik.`,
          },
          {
            id: "l37-naked",
            label: "(Nøgen) — Ærligt blik",
            x: 38,
            y: 48,
            title: "(Nøgen) — uden masker",
            body: `• At stå nøgen uden forstillelse, forsvar eller skam — åben og sandfærdig.`,
          },
          {
            id: "l37-mirror",
            label: "Spejling",
            x: 50,
            y: 44,
            title: "Spejling",
            body: `• I det uforstillede møde sker en ren spejling, hvor sandheden om os selv træder frem.`,
          },
          {
            id: "l37-recognition",
            label: "Selv-erkendelse — Kristi billede",
            x: 63,
            y: 48,
            title: "Selv-erkendelse — Kristi billede",
            body: `• Når egoets klæder lægges bort uden skam, åbenbares selv-erkendelsen: Kristi billede i os.`,
          },
        ],
        notes: [
          "Selv-erkendelse — Kristi billede.",
          "Træde på ego og stå (nøgen) i ren spejling.",
          "Aflægge skyld og skam — møde sig selv med et ærligt blik.",
        ],
      },
      {
        id: "logion-38",
        number: 38,
        title: "Logion 38 — Den naturlige cyklus af afstand & nærhed",
        subtitle: "Tilbagevending, at komme på afstand — og længslen der får os til at søge nær",
        image: "/assets/studies/logion-38-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l38-cycle",
            label: "Naturlig cyklus",
            x: 50,
            y: 27,
            title: "Naturlig cyklus",
            body: `• Det åndelige liv bevæger sig ikke i en lige linje, men i en levende, opadgående spiral og naturlig cyklus.`,
          },
          {
            id: "l38-distance",
            label: "Tilbagevending & afstand",
            x: 58,
            y: 46,
            title: "Tilbagevending og komme på afstand",
            body: `• Der er faser med nærhed og tilbagevending, og faser hvor man kommer på afstand — begge hører med til modningen.`,
          },
          {
            id: "l38-near",
            label: "Afstanden får os til at søge nær",
            x: 50,
            y: 82,
            title: "Afstanden får os til at søge nær",
            body: `• Netop oplevelsen af afstand vækker længslen og driver os tilbage for at søge endnu nærmere Kilden.`,
          },
        ],
        notes: [
          "Naturlig cyklus: bevægelsen i spiralen gennem tilbagevending og det at komme på afstand.",
          "Afstanden får os til at søge nær.",
        ],
      },
      {
        id: "logion-39",
        number: 39,
        title: "Logion 39 — Nøglen, Duen & Slangen (Non-dualitet)",
        subtitle: "Skjult bag ydre exoterisk religion — foreningen af kærligt syn og jordbundet vågenhed",
        image: "/assets/studies/logion-39-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l39-key",
            label: "Nøglen · Skjult i ydre religion",
            x: 72,
            y: 53,
            title: "Nøglen — ydre exoterisk religion & ritualer",
            body: `• Ydre exoterisk religion og ritualer har gemt nøglen bort (»religioner skjult«).
• Opgaven er selv at få fat på nøglen og åbne vejen ind til centrum.`,
          },
          {
            id: "l39-dove",
            label: "1) Duen — Åbent kærligt syn",
            x: 29,
            y: 28,
            title: "1) Duen — åbne, kærlige spirituelle syn",
            body: `• Duen repræsenterer uskyld, åbenhed og det kærlige, spirituelle overblik.`,
          },
          {
            id: "l39-serpent",
            label: "2) Slangen — Jordbundet & vågen",
            x: 34,
            y: 74,
            title: "2) Slangen — totalt jordbundet og vågen",
            body: `• Slangen er totalt jordbundet og stiller spørgsmålet: »Hvad er foran mig?«
• Vågen nærvær uden projektioner — klarsyn i den konkrete virkelighed.`,
          },
          {
            id: "l39-nonduality",
            label: "Non-dualitet",
            x: 47,
            y: 20,
            title: "Non-dualitet (Duen + Slangen)",
            body: `• Nøglen vindes ved foreningen af Duen (himlens kærlige syn) og Slangen (jordens skarpe, projektionsfrie vågenhed) — ren non-dualitet.`,
          },
        ],
        notes: [
          "Ydre exoterisk religion og ritualer holder nøglen skjult (»religioner skjult«).",
          "Sådan får vi fat på nøglen: 1) Duen og 2) Slangen.",
          "Duen: åbne, kærlige spirituelle syn.",
          "Slangen: totalt jordbundet — »Hvad er foran mig?« — vågen (ikke projektioner).",
          "Tilsammen danner Duen og Slangen non-dualitet.",
        ],
      },
      {
        id: "logion-40",
        number: 40,
        title: "Logion 40 — Den esoteriske indre rejse & Centrum",
        subtitle: "Træet med dybe rødder plantet i Faderens centrum",
        image: "/assets/studies/logion-40-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-35-40-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 35–40",
        hotspots: [
          {
            id: "l40-esoteric",
            label: "Esoterisk — Indre rejse",
            x: 50,
            y: 18,
            title: "Esoterisk — Den indre rejse",
            body: `• I modsætning til blot ydre, exoterisk religion er dette den esoteriske, indre rejse mod rod og sandhed.`,
          },
          {
            id: "l40-canopy",
            label: "Levende vækst",
            x: 50,
            y: 38,
            title: "Levende krone — organisk udfoldelse",
            body: `• Kun det træ, der er plantet i det sande centrum, kan udfolde en livskraftig krone.`,
          },
          {
            id: "l40-center",
            label: "Centrum",
            x: 50,
            y: 63,
            title: "Centrum — hjertet i træet",
            body: `• Nøglen fra Logion 39 peger direkte ind mod Centrum — det levende punkt, hvor træet er forankret.`,
          },
          {
            id: "l40-roots",
            label: "Dybe rødder i jorden",
            x: 50,
            y: 81,
            title: "Dybe rødder i virkeligheden",
            body: `• Det, der ikke er plantet i Faderen/Centrum, rykkes op med rode; dybe rødder giver indre stabilitet og liv.`,
          },
        ],
        notes: [
          "Esoterisk — den indre rejse i modsætning til ydre exoteriske ritualer.",
          "Træet står forankret i Centrum med dybe, vidtstrakte rødder.",
          "Nøglen fra Logion 39 fører direkte ind til dette levende Centrum.",
        ],
      },
    ],
  },

  "thomas-41-44": {
    summaryTitle: "Sammenfatning — Kenosis, forandringens flod & Vintræet / Viriditas (Logia 41–44)",
    summaryPoints: [
      "Bro fra 39–40: Ud af egoet mod tomhed som en permanent tilstand af velsignelse.",
      "Logion 41–42: Mindre ego ↓, mere Selv ↑ — alt er i forandring; tilknyt dig ikke (kenosis): »Bliv mere af dig selv, efterhånden som du vandrer afsted«.",
      "Logion 44 (41–44 — Dualisme): Vintræet samler Faderen (rødderne/Kilden), Sønnen (druerne/manifestationen) og Ånden (»Viriditas« — den grønnende livskraft der gennemstrømmer alt).",
      "At fornægte forbindelsen mellem menneske og Gud (det adskilte ego) er at se bort fra Åndens vejledning — man holder døren låst indefra.",
    ],
    originalSketchUrl: "/assets/studies/logion-41-44-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 41–44",
    cards: [
      {
        id: "logion-41-42",
        number: 41,
        title: "Logion 41–42 — Mindre ego, mere Selv (Kenosis)",
        subtitle: "Alt er i forandring, ikke-tilknytning og vandringen mod det sande Selv",
        image: "/assets/studies/logion-41-42-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-41-44-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 41–44",
        hotspots: [
          {
            id: "l41-ego",
            label: "Mindre ego ↓ · Kenosis · Tomhed",
            x: 20,
            y: 45,
            title: "Mindre ego ↓ — Kenosis & Tomhed",
            body: `• Egoet aftager (kenosis — selvtømning), så tomheden bliver en permanent tilstand af velsignelse.
• Når grebet løsnes, falder egoets kontrol bort.`,
          },
          {
            id: "l41-self",
            label: "Mere Selv ↑",
            x: 73,
            y: 31,
            title: "Mere Selv ↑",
            body: `• I takt med at egoet bliver mindre, vokser det sande Selv.
• »Bliv mere af dig selv, efterhånden som du vandrer afsted.«`,
          },
          {
            id: "l41-river",
            label: "Alt er i forandring",
            x: 31,
            y: 74,
            title: "Alt er i forandring",
            body: `• Tilværelsen flyder som en snoet flod — alt er i konstant bevægelse og forandring.
• At klynge sig til det forbigående skaber modstand; at give slip skaber frihed.`,
          },
          {
            id: "l41-wanderer",
            label: "Tilknyt dig ikke — vandr afsted",
            x: 64,
            y: 70,
            title: "Tilknyt dig ikke (Forbigående)",
            body: `• Tilknyt dig ikke undervejs — vær en forbigående (Logion 42).
• Gennem kenosis og fri vandring bliver du mere af dig selv, efterhånden som du vandrer afsted.`,
          },
        ],
        notes: [
          "Overgang fra 39–40: Fra ego mod tomhed som en permanent tilstand og velsignelse.",
          "Mindre ego ↓ · Mere Selv ↑.",
          "Alt er i forandring — tilknyt dig ikke (kenosis).",
          "»Bliv mere af dig selv, efterhånden som du vandrer afsted.«",
        ],
      },
      {
        id: "logion-44",
        number: 44,
        title: "Logion 44 — Vintræet: Faderen, Sønnen & Ånden (Viriditas)",
        subtitle: "Dualisme, det adskilte ego og Åndens levende strøm gennem alt",
        image: "/assets/studies/logion-44-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-41-44-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 41–44",
        hotspots: [
          {
            id: "l44-son",
            label: "Sønnen (Manifestation)",
            x: 31,
            y: 33,
            title: "Sønnen — Manifestation",
            body: `• Nogen foretrækker manifestationen — frugten og den synlige skikkelse (Sønnen) på vintræet.`,
          },
          {
            id: "l44-viriditas",
            label: "Ånden — »Viriditas«",
            x: 50,
            y: 58,
            title: "Forkast ikke Ånden — »Viriditas«",
            body: `• Forkast ikke Ånden, der gennemstrømmer alt — »Viriditas« (den grønnende, levende kraft fra rod til frugt).
• Ånden er selve livsstrømmen, der forbinder Kilden (Faderen) med manifestationen (Sønnen).`,
          },
          {
            id: "l44-father",
            label: "Faderen (Kilden)",
            x: 50,
            y: 84,
            title: "Faderen — Andre fokuserer på Kilden",
            body: `• Rødderne i jorden repræsenterer Faderen — den dybe, skjulte Kilde, som andre fokuserer på.`,
          },
          {
            id: "l44-dualism",
            label: "Dualisme — døren låst indefra",
            x: 70,
            y: 35,
            title: "Dualisme & det adskilte ego",
            body: `• Dualisme fornægter forbindelsen mellem mennesker og Gud (et adskilt ego).
• Når man ser bort fra Åndens vejledning, holder man døren låst indefra.`,
          },
        ],
        notes: [
          "Vintræet som helhed: Andre fokuserer på Kilden (Faderen — rødderne), nogen foretrækker manifestationen (Sønnen — druerne).",
          "Forkast ikke Ånden, der gennemstrømmer alt — »Viriditas« (den levende grønne livskraft).",
          "Dualisme fornægter forbindelsen mellem mennesker og Gud (adskilt ego).",
          "At se bort fra Åndens vejledning er at holde døren låst indefra.",
        ],
      },
    ],
  },

  "thomas-45-47": {
    summaryTitle: "Sammenfatning — Frugt, barnesind & enhed gennem valg (Logia 45–47)",
    summaryPoints: [
      "Logion 45 (Frugt): Druer plukkes kun fra vintræ (liv), ikke fra tidsler (død) — vores formål er at bringe skatte frem fra hjertets kerneværdi, skjult visdom (neuroner) og indre alkymi.",
      "Logion 46 (Forudsætning for frugt): Fra Johannes Døbers indstilling gennem metanoia og den anden dåb til at være som et barn — åben for Guds rige, en verden fuld af undere, glæde, fred og harmoni.",
      "Logion 47 (Hvordan man med barnesind lærer enhed): Dualitet er grundlaget for at lære enhed — gennem hele valg (ikke tosindet), skelneevne, ikke-tilknytning og at tømme sig selv til det højeste plan, hvor alle alternativer udspringer af samme realitet.",
    ],
    originalSketchUrl: "/assets/studies/logion-45-47-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 45–47",
    cards: [
      {
        id: "logion-45",
        number: 45,
        title: "Logion 45 — Frugt, tidsler & hjertets skjulte skatte",
        subtitle: "Liv vs. død, talen, kerneværdi og indre alkymi",
        image: "/assets/studies/logion-45-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-45-47-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 45–47",
        hotspots: [
          {
            id: "l45-grapes",
            label: "Druer · Liv · Skatte",
            x: 24,
            y: 36,
            title: "Druer plukkes kun fra vintræ — Liv & skatte",
            body: `• Druer plukkes kun fra et vintræ (liv).
• Vi skal bringe skatte frem — det er vores formål.`,
          },
          {
            id: "l45-thorns",
            label: "Tidsler · Død · Talen",
            x: 77,
            y: 45,
            title: "Tidsler, død & talen",
            body: `• Fra tidsler høstes ikke druer, men torne og død.
• Talen afslører, hvad der bor i hjertet — om vi taler fra liv eller fra tidsler.`,
          },
          {
            id: "l45-heart",
            label: "Kerneværdi (Hjertet)",
            x: 50,
            y: 77,
            title: "Hjertet — Kerneværdi",
            body: `• Under overfladen ligger hjertet som vores indre kerneværdi og skatkammer.
• Alt, hvad vi frembringer i ord og frugt, udspringer herfra.`,
          },
          {
            id: "l45-neurons",
            label: "Neuroner (skjult visdom)",
            x: 31,
            y: 75,
            title: "Neuroner — skjult visdom",
            body: `• Hjertets og kroppens skjulte visdom (neuroner), som bærer dybere indsigt end blot det overfladiske sind.`,
          },
          {
            id: "l45-alchemy",
            label: "Oplevelser · Alkymi & verdenssyn",
            x: 68,
            y: 75,
            title: "Lagrede oplevelser, sanser & alkymi",
            body: `• Oplevelser og sanser lagres i det indre.
• Gennem indre alkymi, fortolkning og verdenssyn forvandles oplevelserne enten til god frugt (skatte) eller til tidsler.`,
          },
        ],
        notes: [
          "Druer plukkes kun fra vintræ (liv) — ikke fra tidsler (død).",
          "Vores formål: Vi skal bringe skatte frem (bl.a. gennem talen).",
          "Hjertet rummer vores kerneværdi og neuroner (skjult visdom).",
          "Oplevelser og sanser lagres og forvandles gennem alkymi, fortolkning og verdenssyn.",
        ],
      },
      {
        id: "logion-46",
        number: 46,
        title: "Logion 46 — Forudsætning for frugt: Metanoia & barnesind",
        subtitle: "Johannes Døbers indstilling, den anden dåb og Guds rige fuld af undere",
        image: "/assets/studies/logion-46-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-45-47-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 45–47",
        hotspots: [
          {
            id: "l46-fruit",
            label: "God frugt",
            x: 26,
            y: 28,
            title: "Forudsætning for god frugt",
            body: `• God frugt og liv (Logion 45) forudsætter en indre forvandling i hjertet.`,
          },
          {
            id: "l46-john",
            label: "Johannes Døbers indstilling",
            x: 25,
            y: 74,
            title: "Johannes Døbers indstilling",
            body: `• Ydmyghed, forberedelse og villighed til omvendelse — den indre holdning der åbner vejen.`,
          },
          {
            id: "l46-heart",
            label: "Hjertet — Forudsætning for liv",
            x: 47,
            y: 63,
            title: "Hjertet som forudsætning for liv",
            body: `• Et åbent, modtageligt hjerte er forudsætningen for, at det nye liv kan bryde frem.`,
          },
          {
            id: "l46-metanoia",
            label: "Metanoia · Barnesind · Den anden dåb",
            x: 61,
            y: 42,
            title: "Højere bevidsthedsniveauer, metanoia & at være som et barn",
            body: `• Højere bevidsthedsniveauer åbnes gennem metanoia (sindelagsforandring).
• At være som et barn — født af den anden dåb (Åndens dåb).`,
          },
          {
            id: "l46-kingdom",
            label: "Guds rige — verden fuld af undere",
            x: 73,
            y: 58,
            title: "Guds rige — Glæde, fred & harmoni",
            body: `• Guds rige er at være åben for en verden fuld af undere.
• Frugten er glæde, fred og harmoni.`,
          },
        ],
        notes: [
          "Forudsætning for god frugt og liv: Johannes Døbers indstilling i hjertet.",
          "Vejen ind i højere bevidsthedsniveauer: Metanoia, at være som et barn og at blive født af den anden dåb.",
          "Guds rige: At være åben for en verden fuld af undere — i glæde, fred og harmoni.",
        ],
      },
      {
        id: "logion-47",
        number: 47,
        title: "Logion 47 — Hvordan man med barnesind lærer enhed",
        subtitle: "Dualitet som grundlag for enhed, hele valg, skelneevne og selvtømning",
        image: "/assets/studies/logion-47-watercolor.jpg",
        originalSketchUrl: "/assets/studies/logion-45-47-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 45–47",
        hotspots: [
          {
            id: "l47-choice",
            label: "1) Valg & enhed — ikke tosindet",
            x: 38,
            y: 50,
            title: "1) Alle skal træffe valg (ikke tosindet)",
            body: `• Alle skal træffe valg — ikke være tosindet, men leve med sit valg.
• Enhed: at gå fuldt op i det, man vælger.`,
          },
          {
            id: "l47-discern",
            label: "2) Skelneevne",
            x: 50,
            y: 84,
            title: "2) Skelneevne",
            body: `• Skelneevne er at kunne vælge det, der passer sig til de aktuelle omstændigheder.`,
          },
          {
            id: "l47-empty",
            label: "4–5) Ikke knytte sig · Tømme sig selv",
            x: 50,
            y: 21,
            title: "4) Ikke knytte sig · 5) Tømme sig selv",
            body: `• Ikke knytte sig fast til det ene eller andet.
• Tømme sig selv, så nye muligheder kan opstå.`,
          },
          {
            id: "l47-unity",
            label: "Dualitet → grundlag for enhed",
            x: 74,
            y: 34,
            title: "Dualitet — grundlaget for at lære enhed",
            body: `• De to poler (dualitet) er ikke en hindring, men selve øvelsespladsen og grundlaget for at lære enhed.`,
          },
          {
            id: "l47-highest",
            label: "6) Højeste plan — samme realitet",
            x: 62,
            y: 50,
            title: "6) Det højeste plan",
            body: `• Det højeste plan er dér, hvor man ser alle alternativer udspringe af den samme realitet.`,
          },
        ],
        notes: [
          "Dualitet er grundlaget for at lære enhed.",
          "1) Alle skal træffe valg (ikke tosindet — lev med det). Enhed: gå fuldt op i det.",
          "2) Skelneevne: at vælge det, der passer sig til de aktuelle omstændigheder.",
          "4) Ikke knytte sig til …",
          "5) Tømme sig selv, så nye muligheder opstår.",
          "6) Højeste plan: hvor man ser alle alternativer udspringe af den samme realitet.",
        ],
      },
    ],
  },

  "thomas-48-50": {
    summaryTitle: "Sammenfatning — Fredsstiftelse, at blive ét & Lysets løsenord (Logia 48–50)",
    summaryPoints: [
      "Logion 48 (Fredsstifter): Når to slutter fred i samme hus, træder egoerne ned (↓), og enheden frigør en intensifikationsproces — fra konflikt gennem kommunikation, forhandling og mediation til fred og væren (identitet ↑).",
      "Logion 49 (At blive ét — giver adgang til Riget): Den udvalgte forener modsætninger og tilhører Riget — en bevægelse gennem nedstigning i verden og opstigning/tilbagevenden (som Joseph Campbells »The Hero with a Thousand Faces«).",
      "Logion 50 (Lysets kilde & Løsenordet): Vi udspringer fra Lysets kilde gennem billede/ikon (Paradis) og gør det tydeligt i alle vores gerninger, at vi er børn af lyset — løsenordet er bevægelse og hvile på samme tid (aktiv & passiv).",
    ],
    originalSketchUrl: "/assets/studies/logion-48-50-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 48–50",
    cards: [
      {
        id: "logion-48",
        number: 48,
        title: "Logion 48 — Fredsstifteren & Enhedens kraft",
        subtitle: "Når egoet sænkes, forvandles konflikt til fred, nærvær og koncentreret energi",
        image: "/assets/studies/logion-48-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-48-50-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 48–50",
        hotspots: [
          {
            id: "l48-energy",
            label: "Koncentration af energi · Kommunikation",
            x: 50,
            y: 20,
            title: "Koncentration af energi & Tale / Kommunikation",
            body: `• Enheden frigør en intensifikationsproces og samler en stærk koncentration af energi.
• Bevidst tale og kommunikation bygger bro over spændingen.`,
          },
          {
            id: "l48-ego",
            label: "Ego ↓ · Conflict resolution",
            x: 21,
            y: 48,
            title: "Ego ↓ — Conflict resolution",
            body: `• På begge sider må egoet sænkes (Ego ↓).
• Konkrete veje: Forhandling, fredsstiftelse og mediation.`,
          },
          {
            id: "l48-conflict",
            label: "Konflikt → Enhed",
            x: 50,
            y: 53,
            title: "Fra konflikt til enhed",
            body: `• Når to parter i konflikt træder ind i det samme hus i fred, ophører modstanden, og en ny fælles kraft frigøres.`,
          },
          {
            id: "l48-peace",
            label: "Fred · Being / Væren ↑",
            x: 50,
            y: 76,
            title: "Fred — Being, Væren (Identitet) ↑",
            body: `• Når egoet falder til ro, løftes freden og den dybere væren/identitet op (↑).`,
          },
        ],
        notes: [
          "Enheden frigør en intensifikationsproces og skaber koncentration af energi.",
          "Conflict resolution gennem tale/kommunikation: forhandling, fredsstiftelse og mediation.",
          "Når egoet sænkes på begge sider (Ego ↓), forvandles konflikt til fred og dybere væren/identitet (Being ↑).",
        ],
      },
      {
        id: "logion-49",
        number: 49,
        title: "Logion 49 — At blive ét giver adgang til Riget",
        subtitle: "Forening af modsætninger, nedstigning i verden & opstigning tilbage til Riget",
        image: "/assets/studies/logion-49-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-48-50-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 48–50",
        hotspots: [
          {
            id: "l49-one",
            label: "Forener modsætninger · Udvalgt · Én",
            x: 50,
            y: 41,
            title: "At blive ét — Forener modsætninger",
            body: `• Den, der forener modsætningerne i sig selv, bliver udvalgt og tilhører Riget.
• At blive ét giver adgang til Riget.`,
          },
          {
            id: "l49-descent",
            label: "Nedstigning — Udgår",
            x: 26,
            y: 52,
            title: "Nedstigning (Udgår fra Riget)",
            body: `• Sjælen udgår fra Riget og stiger ned i verden — rejsens første bevægelse.`,
          },
          {
            id: "l49-world",
            label: "Verden: Forenet eller splittet?",
            x: 50,
            y: 84,
            title: "Verden — Forenet vs. splittet",
            body: `• I verden står vi dagligt ved skillevejen mellem at leve splittet eller forenet.
• Refleksionsspørgsmål: »Hvilke valg træffer jeg i dag, som gør mig mere forenet?«`,
          },
          {
            id: "l49-ascent",
            label: "Opstigning / Returner (Campbell)",
            x: 75,
            y: 52,
            title: "Opstigning & Tilbagevenden — Campbells helterejse",
            body: `• Fra verden begynder opstigningen og tilbagevenden (»Returner«) mod Riget.
• Parallel til Joseph Campbells »The Hero with a Thousand Faces« (udgang → prøvelse → hjemkomst).`,
          },
        ],
        notes: [
          "At blive ét giver adgang til Riget: man forener modsætninger, bliver udvalgt og tilhører dermed Riget.",
          "Bevægelsen: Nedstigning (udgår til verden) → valg mellem splittet eller forenet → Opstigning (returner), jf. Joseph Campbells »The Hero with a Thousand Faces«.",
          "Dagligt spørgsmål: »Hvilke valg træffer jeg i dag, som gør mig mere forenet?«",
        ],
      },
      {
        id: "logion-50",
        number: 50,
        title: "Logion 50 — Lysets kilde & Løsenordet (Bevægelse og hvile)",
        subtitle: "Billede & ikon, børn af lyset og enheden af aktiv bevægelse og rolig hvile",
        image: "/assets/studies/logion-50-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-48-50-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 48–50",
        hotspots: [
          {
            id: "l50-source",
            label: "Lysets kilde",
            x: 50,
            y: 16,
            title: "Lysets kilde",
            body: `• Vores sande oprindelse: vi kommer fra Lyset, dér hvor Lyset blev til af sig selv.`,
          },
          {
            id: "l50-icon",
            label: "Image and Icon · Paradis",
            x: 50,
            y: 45,
            title: "Image and Icon — Paradis",
            body: `• Mellem Lysets kilde og vores jordiske gerninger står billedet og ikonet — Paradis som genskinnet af oprindelsen.`,
          },
          {
            id: "l50-password",
            label: "Løsenordet (Bevægelse & hvile)",
            x: 22,
            y: 72,
            title: "Løsenordet — Bevægelse & hvile på samme tid",
            body: `• Tegnet (løsenordet) i os er bevægelse og hvile på »samme tid« — ligesom en cykel, der holder balance og ro netop i bevægelsen.`,
          },
          {
            id: "l50-yinyang",
            label: "Børn af lyset · Aktiv & passiv",
            x: 63,
            y: 74,
            title: "Tydelig: Vi er børn af lyset — Aktiv & passiv",
            body: `• Vi gør det tydeligt i alle vores gerninger, at vi er børn af lyset.
• Foreningen af aktiv og passiv — bevægelse og ro/hvile i ét (Yin-Yang).`,
          },
          {
            id: "l50-return",
            label: "Tilbage til Lysets kilde",
            x: 84,
            y: 45,
            title: "Tilbagevenden til Lysets kilde",
            body: `• Når bevægelse og hvile er forenet i os, fører cirklen os direkte tilbage til Lysets kilde.`,
          },
        ],
        notes: [
          "Lysets kilde → Image and Icon / Paradis.",
          "Tydelig: Vi er børn af lyset — i alle vores gerninger.",
          "Løsenordet (tegnet): Bevægelse og hvile på »samme tid« (aktiv og passiv forenet som i cyklen og Yin-Yang), som fører tilbage til Lysets kilde.",
        ],
      },
    ],
  },

  "thomas-51-56": {
    summaryTitle: "Sammenfatning — Nuet, hjertets omskærelse & åndelig fattigdom (Logia 51–56)",
    summaryPoints: [
      "Logion 51–53: Mellem fortidens profeter (52) og den kommende verdens hvile (51) står Nuet — bevidsthed (at kende) og det indre liv, hvor vi skærer det overflødige væk fra hjertet (53) og lytter til intuitionen og Jesus som indre lærer.",
      "Logion 54 (Fattigdom): En indre tilstand af længsel og stærk sensitivitet (modtagelig og åben for Ånden) — i modsætning til at være bedøvet, overbelastet, ufølsom og »fuld«.",
      "Logion 55–56 (Give slip): At løsne lænkerne til både familiens normer/socialisering (55) og det ydre kosmos/illusionen (56 — »ikke gøre sig til venner med«), som uden Ånden er livløst og uden barmhjertighed.",
    ],
    originalSketchUrl: "/assets/studies/logion-51-56-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 51–56",
    cards: [
      {
        id: "logion-51-53",
        number: 51,
        title: "Logion 51–53 — Nuet, Bevidsthed & Hjertets omskærelse",
        subtitle: "Fortidens profeter, den kommende hvile, ydre ritualer og det indre liv",
        image: "/assets/studies/logion-51-53-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-51-56-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 51–56",
        hotspots: [
          {
            id: "l52-past",
            label: "Logion 52 — Fortidens profeter",
            x: 20,
            y: 22,
            title: "Logion 52 — Fortidens profeter (»Huske«)",
            body: `• At stirre bagud på fortidens profeter og blot »huske« fører væk fra den levende nærværelse lige foran os.`,
          },
          {
            id: "l53-nu",
            label: "Logion 53 — NU · Ydre ritualer",
            x: 50,
            y: 22,
            title: "Logion 53 — Omskærelse, ydre ritualer & NU",
            body: `• Ydre ritualer og omskærelse har kun værdi som tegn på det levende NU — den sande omskærelse sker i Ånden og i hjertet.`,
          },
          {
            id: "l51-future",
            label: "Logion 51 — Kommende verden · Hvile",
            x: 80,
            y: 22,
            title: "Logion 51 — Den kommende verden & Hvile",
            body: `• Den hvile og nye verden, vi venter på i fremtiden, er allerede til stede — den opdages i Nuet.`,
          },
          {
            id: "l51-eye",
            label: "Bevidsthed · Kende",
            x: 50,
            y: 48,
            title: "Bevidsthed — at kende i Nuet",
            body: `• Både fortidens minder og fremtidens forventninger samles ind i ét vågent punkt: klar bevidsthed (at kende).`,
          },
          {
            id: "l53-heart",
            label: "Indre liv · Skære overflødigt væk",
            x: 50,
            y: 76,
            title: "Indre liv — Tømme sig selv & skære overflødigt væk",
            body: `• Hjertets omskærelse: at tømme sig selv og skære alt overflødigt væk fra hjertet, så det indre liv kan ånde frit.`,
          },
          {
            id: "l53-teacher",
            label: "Intuition · Jesus som indre lærer",
            x: 72,
            y: 76,
            title: "Intuition & Jesus som indre lærer",
            body: `• Intuition — at skærpe fornemmelserne og lytte direkte til Jesus som indre lærer.`,
          },
        ],
        notes: [
          "Logion 52 (fortidens profeter / »huske«) og Logion 51 (den kommende verden / hvile) samles begge i det vågne NU.",
          "Logion 53: Fra ydre ritualer/omskærelse til bevidsthed (at kende) og indre liv i hjertet.",
          "Hjertets omskærelse: Tømme sig selv og skære overflødigt væk fra hjertet.",
          "Intuition — skærpe fornemmelser og lytte til Jesus som indre lærer.",
        ],
      },
      {
        id: "logion-54",
        number: 54,
        title: "Logion 54 — Åndelig fattigdom & Modtagelighed",
        subtitle: "Længsel, sensitivitet og åbenhed for Ånden vs. den bedøvede, »fulde« tilstand",
        image: "/assets/studies/logion-54-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-51-56-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 51–56",
        hotspots: [
          {
            id: "l54-spirit",
            label: "Ånden strømmer ind",
            x: 45,
            y: 24,
            title: "Åndens lys modtages i det åbne rum",
            body: `• Kun hvor der er plads og åbenhed, kan Ånden strømme frit ind.`,
          },
          {
            id: "l54-open",
            label: "Fattigdom · Modtagelig & åben",
            x: 32,
            y: 58,
            title: "Fattigdom — Indre længsel & stærk sensitivitet",
            body: `• Åndelig fattigdom er en indre tilstand af længsel og stærk sensitivitet — modtagelig og åben.
• Eksperimenter: nød, mangel og faste kan åbne denne modtagelighed.`,
          },
          {
            id: "l54-closed",
            label: "Bedøvet · Overbelastet · Fuld",
            x: 72,
            y: 58,
            title: "Kontrast: Bedøvet, overbelastet & fuld",
            body: `• Når opmærksomheden er overbelastet, bedøvet, ufølsom og »fuld«, preller Åndens stråler af på overfladen.`,
          },
        ],
        notes: [
          "Fattigdom: en indre tilstand af længsel og stærk sensitivitet — modtagelig og åben for Ånden.",
          "Eksperimenter: nød, mangel og faste som øvelse i indre åbenhed.",
          "Kontrasten: at være bedøvet, overbelastet i opmærksomheden, ufølsom og »fuld«.",
        ],
      },
      {
        id: "logion-55-56",
        number: 55,
        title: "Logion 55 & 56 — Give slip på socialisering & ydre Kosmos",
        subtitle: "Frihed fra familiens normer og det livløse kosmos — tilbage til vitalitetens Kilde",
        image: "/assets/studies/logion-55-56-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-51-56-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 51–56",
        hotspots: [
          {
            id: "l55-free",
            label: "Fattigdom — Give slip",
            x: 47,
            y: 31,
            title: "Fattigdom — at give slip",
            body: `• Indre frihed kræver, at man løsner lænkerne til både de sociale forventninger og verdens ydre illusion.`,
          },
          {
            id: "l55-family",
            label: "Logion 55 — Familie & socialisering",
            x: 21,
            y: 66,
            title: "Logion 55 — Familie, normer & socialisering",
            body: `• At give slip på familiens normer, forventninger og socialisering, når de binder sjælen fast.`,
          },
          {
            id: "l56-cosmos",
            label: "Logion 56 — Ydre Kosmos · Illusion",
            x: 70,
            y: 66,
            title: "Logion 56 — »Ikke gøre sig til venner med« Kosmos",
            body: `• Det ydre Kosmos som illusion — »ikke gøre sig til venner med« et system præget af:
  - Ingen barmhjertighed
  - Flertal marginaliseres
  - Undertrykkelse`,
          },
          {
            id: "l56-dead",
            label: "Livløs uden Ånd — Vitaliteten dør",
            x: 88,
            y: 69,
            title: "Livløs uden Ånd",
            body: `• Et kosmos uden Ånd er livløst som et lig.
• »Når mennesker ikke længere kan se kilden til det, der får alt til at springe frem og flyde — så dør vitaliteten.«`,
          },
        ],
        notes: [
          "Logion 55 (Fattigdom — give slip): Løsne båndene til familie, normer, forventninger og socialisering.",
          "Logion 56 (Fattigdom — give slip): »Ikke gøre sig til venner med« det ydre Kosmos (illusionen) — ingen barmhjertighed, flertal marginaliseres, undertrykkelse.",
          "Livløs uden Ånd: »Når mennesker ikke længere kan se kilden til det, der får alt til at springe frem og flyde — så dør vitaliteten.«",
        ],
      },
    ],
  },

  "thomas-57-61": {
    summaryTitle: "Sammenfatning — Hvede & ukrudt, nærvær i Nuet & enhedens opfattelse (Logia 57–61)",
    summaryPoints: [
      "Logion 57: Hvede og ukrudt (eller vores projektioner og det, der kommer i vejen for egne planer) — »Lad det være« indtil afslutningen, resultatet af en bestemt kurs.",
      "Logion 58: Midt i denne verdens problemer og vanskeligheder (døde/døende) fører en åben og accepterende holdning ind i »Livet«: vækkelse, større livskvalitet, udvikling, mere bevidsthed og guddommelige egenskaber.",
      "Logion 59: Lær opmærksomhed og bevidsthed om Guds nærvær i livet i denne verden (først føle i hjertet → derefter forlænge koncentration i NU), før porten (døden) — for det er svært at lære i det næste.",
      "Logion 60–61: Samme fysiske virkelighed — forskellig opfattelse: enten opslugt/»spist« i et fragmenteret ego, der overskygger, eller levende og åben i lyset og enheden fra Kilden (Father): »Hele: Dig + Mig = Dig«.",
    ],
    originalSketchUrl: "/assets/studies/logion-57-61-original-skitse.jpg",
    originalSketchTitle: "Original notesbogsskitse — Logion 57–61",
    cards: [
      {
        id: "logion-57",
        number: 57,
        title: "Logion 57 — Hvede & Ukrudt · »Lad det være«",
        subtitle: "Guds område, Kosmos, projektioner og afslutningen af en kurs",
        image: "/assets/studies/logion-57-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-57-61-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 57–61",
        hotspots: [
          {
            id: "l57-god",
            label: "Guds område",
            x: 70,
            y: 22,
            title: "Guds område",
            body: `• Over Kosmos og vores snævre planer hviler Guds område — den større helhed, der ser hele marken.`,
          },
          {
            id: "l57-kosmos",
            label: "Kosmos",
            x: 47,
            y: 42,
            title: "Kosmos (marken)",
            body: `• I Kosmos vokser godt og svært side om side.`,
          },
          {
            id: "l57-wheat",
            label: "Hvede & Ukrudt (projektioner?)",
            x: 24,
            y: 58,
            title: "Hvede & Ukrudt",
            body: `• Ukrudt — eller vores egne projektioner? Noget, der kommer i vejen for vores egne planer.
• Hvis vi river det op for tidligt i utålmodighed, skader vi hveden.`,
          },
          {
            id: "l57-letbe",
            label: "»Lad det være«",
            x: 58,
            y: 64,
            title: "»Lad det være«",
            body: `• Tålmodighed og tillid: »Lad det være« og lad tiden og væksten selv afsløre frugten.`,
          },
          {
            id: "l57-end",
            label: "Afslutningen (resultatet af en kurs)",
            x: 85,
            y: 64,
            title: "Afslutningen — resultatet af en bestemt kurs",
            body: `• Høsten er ikke vilkårlig straf, men den naturlige afslutning og resultatet af en bestemt kurs.`,
          },
        ],
        notes: [
          "Guds område hviler over Kosmos, hvor hvede og ukrudt vokser side om side.",
          "Ukrudt (eller vores projektioner?): noget, der kommer i vejen for vores egne planer.",
          "»Lad det være« — indtil afslutningen (resultatet af en bestemt kurs).",
        ],
      },
      {
        id: "logion-58",
        number: 58,
        title: "Logion 58 — Gennem vanskeligheder til »Livet«",
        subtitle: "Åbenhed og accept forvandler problemer til vækkelse og guddommelige egenskaber",
        image: "/assets/studies/logion-58-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-57-61-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 57–61",
        hotspots: [
          {
            id: "l58-problems",
            label: "Problemer & vanskeligheder",
            x: 24,
            y: 50,
            title: "Denne verden (døde / døende) → Problemer & vanskeligheder",
            body: `• Knytter sig til Logion 56 (døde) og Logion 57 (døende) i denne verden.
• Problemer og vanskeligheder er ikke blot forhindringer, men vejen ind i dybere liv.`,
          },
          {
            id: "l58-open",
            label: "Åben · Accepterende → »Livet«",
            x: 52,
            y: 50,
            title: "Åben & accepterende → »Livet«",
            body: `• Når vi møder modgangen med en åben og accepterende holdning, åbnes døren til selve »Livet«.`,
          },
          {
            id: "l58-awake",
            label: "Vækkelse · Større livskvalitet",
            x: 84,
            y: 29,
            title: "Vækkelse & større livskvalitet",
            body: `• Frugten af at gå igennem vanskeligheder med åbenhed er åndelig vækkelse og større livskvalitet.`,
          },
          {
            id: "l58-dev",
            label: "Udvikling · Bevidsthed · Guddommelige egenskaber",
            x: 84,
            y: 71,
            title: "Udvikling, mere bevidsthed & guddommelige egenskaber",
            body: `• Vanskelighederne modner os til indre udvikling, mere bevidsthed og udfoldelse af guddommelige egenskaber.`,
          },
        ],
        notes: [
          "Denne verden (Logion 56: døde · Logion 57: døende) rummer problemer og vanskeligheder.",
          "En åben og accepterende holdning midt i modgangen fører ind i »Livet«.",
          "Resultat: Vækkelse & større livskvalitet — samt udvikling, mere bevidsthed og guddommelige egenskaber.",
        ],
      },
      {
        id: "logion-59",
        number: 59,
        title: "Logion 59 — Opmærksomhed på Guds nærvær i NU",
        subtitle: "Livet i denne verden vs. det næste — porten, hjertet og forlænget koncentration",
        image: "/assets/studies/logion-59-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-57-61-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 57–61",
        hotspots: [
          {
            id: "l59-gate",
            label: "Døden — Porten",
            x: 53,
            y: 25,
            title: "Døden — Porten mellem to liv",
            body: `• Porten adskiller livet i denne verden fra livet i det næste.`,
          },
          {
            id: "l59-feel",
            label: "Først føle (Hjertet)",
            x: 23,
            y: 58,
            title: "Livet i denne verden — Først føle",
            body: `• Her i livet skal vi lære opmærksomhed og bevidsthed om Guds nærvær.
• Første skridt: Først føle nærværet direkte i hjertet.`,
          },
          {
            id: "l59-nu",
            label: "NU — Forlænge koncentration",
            x: 40,
            y: 58,
            title: "NU — Derefter forlænge koncentration",
            body: `• Når nærværet er mærket i hjertet, øver vi os i at blive i NU og derefter forlænge koncentrationen.`,
          },
          {
            id: "l59-next",
            label: "Livet i det næste (svært at lære der)",
            x: 76,
            y: 55,
            title: "Livet i det næste — svært at lære i næste",
            body: `• Det er svært først at skulle lære bevidsthed om Guds nærvær i det næste liv — øvelsen hører til her og nu, mens vi er i live.`,
          },
        ],
        notes: [
          "Livet i denne verden: Lære opmærksomhed og bevidsthed om Guds nærvær.",
          "Praksis i NU: Først føle (i hjertet) → derefter forlænge koncentration.",
          "Døden er porten til livet i det næste — det er svært først at lære det i det næste.",
        ],
      },
      {
        id: "logion-60-61",
        number: 60,
        title: "Logion 60–61 — Samme fysiske virkelighed, forskellig opfattelse",
        subtitle: "Opslugt i et fragmenteret ego vs. levende i lyset og enheden (Dig + Mig = Dig)",
        image: "/assets/studies/logion-60-61-diagram.svg",
        originalSketchUrl: "/assets/studies/logion-57-61-original-skitse.jpg",
        originalSketchTitle: "Original notesbogsskitse — Logion 57–61",
        hotspots: [
          {
            id: "l60-eaten",
            label: "Opslugt · »Spist« · Fragmenteret ego",
            x: 25,
            y: 55,
            title: "Opslugt / »Spist« / Død — Fragmenteret ego",
            body: `• Den, der er opslugt og »spist« af det ydre, kan ikke se.
• Et fragmenteret ego overskygger virkeligheden og oplever adskillelse og død.`,
          },
          {
            id: "l60-live",
            label: "Liv · Ikke spist · Åbne / Lys / »Se«",
            x: 63,
            y: 56,
            title: "Kosmos (enhedens transcendens) — Ikke spist · Liv",
            body: `• Når vi står i enhedens transcendens, bliver vi ikke »spist«, men forbliver i Liv.
• Åbne mod lyset — i stand til at »se« og »opfatte« sandt.`,
          },
          {
            id: "l61-father",
            label: "Father (Kilde) → Enhed",
            x: 78,
            y: 22,
            title: "Father (Kilde) → Enhed",
            body: `• Enheden udspringer fra Kilden (Father) og oplyser hele vores opfattelse.`,
          },
          {
            id: "l61-whole",
            label: "Hele: Dig + Mig = Dig",
            x: 50,
            y: 78,
            title: "Hele: Dig + Mig = Dig",
            body: `• Når egoets adskillelse opløses, opdager vi helheden: Dig + Mig = Dig.`,
          },
        ],
        notes: [
          "Samme fysiske virkelighed — forskellig opfattelse.",
          "Opslugt / »spist« / død: kan ikke se — et fragmenteret ego overskygger.",
          "Kosmos (enhedens transcendens) — ikke spist · Liv: åbne mod lys, i stand til at »se« og »opfatte«.",
          "Father (Kilde) → Enhed: Når egoet gennemlyses, træder det hele frem: »Dig + Mig = Dig«.",
        ],
      },
    ],
  },
};
