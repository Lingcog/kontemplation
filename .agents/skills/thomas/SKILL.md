---
name: thomas
description: >-
  Digitaliser håndskrevne notater og skitser om Thomasevangeliet til overskuelige danske
  studienotater og rolige, interaktive moderne akvarel-symbolkort koblet ind på den
  interaktive 1–114 guldcirkel under Studier → Thomasevangeliet. Brug denne skill når
  brugeren kalder @thomas eller uploader noter/fotos om logia i Thomasevangeliet.
---

# Skill: `@thomas` — Thomasevangeliet Studiekort & Moderne Akvarel

Denne skill beskriver den aftalte arbejdsgang, visuelle stil og kodestruktur for at udvide **Studier → Thomasevangeliet** i appen *The Oriental Orthodox Order in the West* (`http://localhost:5188/studier/thomasevangeliet`).

---

## 1. Grundprincipper (aftalt med brugeren)

- **114 logia i guldcirkel (`#D6AB69`):** Cirklen løber med uret fra kl. 12 (`114` ved kl. 12, `57` ved kl. 6). Tema-intervaller vises med farvede buer og farve-understregede tal.
- **Rolige, interaktive symbolkort — ikke vrimlebilleder:** Undgå overfyldte vrimlebilleder med al tekst i ét billede. Brug i stedet rolige illustrationer, hvor brugeren klikker på nummererede guldpunkter for at læse de tilhørende strukturerede noter.
- **Visuel stil:** **Moderne akvarel** (*modern minimalist editorial watercolor*) på varm creme-pergament (`#FBF6EE`), med antik guld (`#D6AB69`), okker (`#C39A19`) og bløde vandfarver (cerulean/indigo, salviegrøn, varme jordtoner).
- **Ingen tekst i selve akvarellen:** Billederne skal være helt fri for bogstaver, tal, ord, rammer og vandmærker, så de klikbare guldpunkter og danske noter står skarpt.
- **Bevar originalen:** Gem altid brugerens uploadede håndtegnede notesbogsfoto i `assets/studies/`, så man kan åbne det via knappen *Se original håndtegnet skitse ↗*.
- **Ophavsret:** Brug aldrig uautoriserede kilder (f.eks. Z-Library). Byg udelukkende på brugerens egne noter/fotos, public domain-tekster eller brugerens egne opsummeringer.

---

## 2. Trin-for-trin arbejdsgang ved nye fotos/noter

### Trin 1: Aflæs håndskrift og gem originalskitsen
1. Kopiér brugerens uploadede foto til `assets/studies/logion-<nr>-original-skitse.jpg`.
2. Hvis skriften er lille eller tæt, beskær relevante områder midlertidigt i `/tmp/` og læs dem med `read_file`, så hvert dansk/engelsk ord aflæses præcist.
3. Identificér:
   - Hvilke **logion-numre (1–114)** siden dækker.
   - Hvilket **tema-interval** på guldcirklen (`DEFAULT_THOMAS_THEMES` i `app.js`) de hører under (eller opret et nyt tema-interval, hvis brugeren har et nyt).
   - De **3–6 hovedsymboler** i skitsen (rumlig komposition, f.eks. over/under havoverfladen eller jordtyper side om side) samt eventuelle sammenfattende punkter.

### Trin 2: Generér moderne akvarel-illustrationer
Brug `image-generator`-subagenten (gerne parallelt, hvis der er flere logia på siden) med disse faste krav:
- **Format:** Landskab `4:3`.
- **Baggrund & palet:** Varm creme-pergament (`#FBF6EE`), antik guld (`#D6AB69`), okker (`#C39A19`), bløde vådt-i-vådt akvarelovergange og god negativ plads.
- **Komposition:** Oversæt den rumlige symbolik fra brugerens håndskitse rent og tydeligt, så hvert hovedsymbol har sit eget naturlige sted i billedet.
- **Forbud:** `STRICTLY NO text, NO letters, NO words, NO numbers, NO labels, NO borders/frames.`
- Kopiér det genererede `.jpg`-billede fra artifact-mappen til `assets/studies/logion-<nr>-watercolor.jpg`.

### Trin 3: Aflæs præcise hotspot-koordinater
1. Åbn hvert genereret akvarelbillede med `read_file`.
2. Aflæs de præcise procentkoordinater (`x: 0..100`, `y: 0..100`) for hvert hovedsymbol, så de nummererede guldpunkter sidder direkte på symbolerne uden at overlappe.

### Trin 4: Opdatér kode og PWA-cache
1. **`data/logia-cards.js`:** Tilføj (eller udvid) temaets nøgle i `LOGIA_CARDS` (f.eks. `"thomas-7-9"`, `"thomas-15-23"`) med:
   - `summaryTitle` & `summaryPoints` (hvis der er en tværgående sammenfatning)
   - `originalSketchUrl`
   - `cards`: array af logion-kort med `id`, `number`, `title`, `subtitle`, `image`, `hotspots` (`id`, `label`, `x`, `y`, `title`, `body`) og `notes` (overskuelig dansk punktopstilling).
2. **`app.js`:** Hvis der er kommet nye tema-intervaller på guldcirklen, tilføj dem til `DEFAULT_THOMAS_THEMES` (med `id`, `from`, `to`, `color`, `title`, `notes`).
3. **`sw.js`:** Tilføj nye billedstier i `ASSETS` og forhøj `CACHE_NAME` (f.eks. `ooow-chants-v15`).

### Trin 5: Verificér
Kør syntakstjek og HTTP-tjek mod den lokale server (`http://localhost:5188`):
```bash
node --check app.js && node --check data/logia-cards.js && node --check sw.js
```
Bekræft at alle nye billeder returnerer HTTP `200`, og fortæl brugeren hvilket tema på cirklen de skal klikke på for at se de nye akvarel-kort.
