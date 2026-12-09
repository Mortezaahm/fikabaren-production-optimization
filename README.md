# Fikabaren ☕

Fikabaren är webbplatsen för ett litet hantverksbageri och kafé. Applikationen är byggd med **React** och **Vite** och har vidareutvecklats inom gruppuppgiften _Produktionsoptimerad frontend_.

Projektets mål har varit att förbättra webbplatsens prestanda, tillgänglighet och leverans genom att optimera bilder, JavaScript, CSS och cachning.

## Liveversioner

| Version                                    | Länk                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| **Baseline** – ursprunglig version         | [fikabaren-baseline.onrender.com](https://fikabaren-baseline.onrender.com/) |
| **Optimerad version** – produktionsversion | [fikabaren-3u6u.onrender.com](https://fikabaren-3u6u.onrender.com/)         |

Baseline-versionen används som jämförelse för att utvärdera förbättringarna i den optimerade versionen.

## Sidor

| Route       | Innehåll                                                                   |
| ----------- | -------------------------------------------------------------------------- |
| `/`         | Startsida med hero, veckans favoriter, galleri, recensioner och nyhetsbrev |
| `/meny`     | Hela menyn med sök, sortering och kategorifilter                           |
| `/meny/:id` | Produktsida, t.ex. `/meny/kanelbulle`                                      |
| `/om-oss`   | Historia, statistik och personal                                           |
| `/kontakt`  | Kontaktformulär och karta                                                  |
| `/varukorg` | Varukorg som sparas i `localStorage`                                       |

## Genomförda optimeringar

Projektet har optimerats inom flera områden:

- **Bildoptimering:** Bilder konverterades till WebP och anpassades i storlek för att minska filstorleken.
- **JavaScript:** Onödiga beroenden och importer reducerades, och koddelning används för att ladda sidornas kod vid behov.
- **CSS:** Onödiga resurser togs bort och stilmallar optimerades.
- **Recensioner:** Recensionsdata flyttades till separata JSON-filer och hämtas vid behov.
- **Cachning:** HTTP-cache konfigurerades för HTML, bilder och byggda resurser.
- **Tillgänglighet:** Förbättringar gjordes av färgkontrast, tangentbordsnavigering, fokusmarkeringar, formulär och semantisk HTML.
- **CI:** GitHub Actions används för att automatiskt bygga projektet vid pushar och pull requests till `main`.

## Testning och analys

Följande verktyg användes under arbetet:

- **Sonda:** Analys av byggda resurser och paketstorlekar.
- **Lighthouse:** Mätning av bland annat prestanda och tillgänglighet.
- **axe DevTools:** Automatiska tillgänglighetstester.
- **Manuell testning:** Kontroll av tangentbordsnavigering, mobilmeny, formulär och responsivitet.
- **GitHub Actions:** Automatisk byggkontroll.

## Kom igång

Kräver Node.js 20.19 eller senare (se `.nvmrc`).

```bash
npm install
npm run dev       # utvecklingsserver på http://localhost:5173
npm run build     # produktionsbygge till dist/
npm run preview   # servera produktionsbygget på http://localhost:4173
```

Mät alltid prestanda mot **produktionsbygget** (`npm run preview` eller den publicerade sajten), aldrig mot utvecklingsservern.

## Publicera på Render

Fikabaren är en Single Page Application och publiceras som en **Render Static Site**.

- **Build command:** `npm ci && npm run build`
- **Publish directory:** `dist`
- **Rewrite rule:** `/*` → `/index.html` (krävs för att direktlänkar som `/meny` ska fungera).

En `render.yaml` med Render-konfiguration finns i projektets rot.

## Projektstruktur

```text
├── index.html
├── public/               # Statiska filer, bilder, skript och favicon
├── scripts/              # Hjälpskript, bland annat bildoptimering
├── src/
│   ├── components/       # Återanvändbara komponenter
│   ├── context/          # Varukorgens state
│   ├── data/             # Produkter och data
│   ├── pages/             # En komponent per route
│   ├── utils/             # Hjälpfunktioner
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── reports/               # Testresultat och dokumentation
├── render.yaml
└── vite.config.js
```

Bilderna är illustrationer genererade för kursen och får användas fritt inom uppgiften.
