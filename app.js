// Fan Park · Aryan's edition
// Vanilla ES module, no build step.

// ---------- Data ----------

// A curated set of 24 nations for the picker. Flag colors are CSS gradients
// so we don't ship any image assets.
const NATIONS = [
  { code: "ARG", name: "Argentina", rank: 1, captain: "Lionel Messi", coach: "Lionel Scaloni", talisman: "Julián Álvarez", flag: "linear-gradient(180deg,#75aadb 33%,#fff 33% 66%,#75aadb 66%)" },
  { code: "FRA", name: "France",    rank: 2, captain: "Kylian Mbappé", coach: "Didier Deschamps", talisman: "K. Mbappé",     flag: "linear-gradient(90deg,#0055a4 33%,#fff 33% 66%,#ef4135 66%)" },
  { code: "BRA", name: "Brazil",    rank: 3, captain: "Marquinhos",   coach: "Dorival Júnior",  talisman: "Vinícius Jr.",  flag: "linear-gradient(135deg,#009c3b,#ffdf00 55%,#009c3b)" },
  { code: "ENG", name: "England",   rank: 4, captain: "Harry Kane",   coach: "Thomas Tuchel",   talisman: "Jude Bellingham", flag: "linear-gradient(#fff 45%,#ce1124 45% 55%,#fff 55%)" },
  { code: "ESP", name: "Spain",     rank: 5, captain: "Álvaro Morata", coach: "Luis de la Fuente", talisman: "Lamine Yamal", flag: "linear-gradient(180deg,#aa151b 25%,#f1bf00 25% 75%,#aa151b 75%)" },
  { code: "POR", name: "Portugal",  rank: 6, captain: "Cristiano Ronaldo", coach: "Roberto Martínez", talisman: "B. Fernandes", flag: "linear-gradient(90deg,#046a38 40%,#da291c 40%)" },
  { code: "NED", name: "Netherlands", rank: 7, captain: "Virgil van Dijk", coach: "Ronald Koeman", talisman: "Cody Gakpo",  flag: "linear-gradient(180deg,#ae1c28 33%,#fff 33% 66%,#21468b 66%)" },
  { code: "GER", name: "Germany",   rank: 8, captain: "Joshua Kimmich", coach: "Julian Nagelsmann", talisman: "Florian Wirtz", flag: "linear-gradient(180deg,#000 33%,#dd0000 33% 66%,#ffce00 66%)" },
  { code: "BEL", name: "Belgium",   rank: 9, captain: "Kevin De Bruyne", coach: "Domenico Tedesco", talisman: "J. Doku", flag: "linear-gradient(90deg,#000 33%,#fae042 33% 66%,#ed2939 66%)" },
  { code: "ITA", name: "Italy",     rank: 10, captain: "Gianluigi Donnarumma", coach: "Luciano Spalletti", talisman: "Federico Chiesa", flag: "linear-gradient(90deg,#008c45 33%,#fff 33% 66%,#cd212a 66%)" },
  { code: "CRO", name: "Croatia",   rank: 11, captain: "Luka Modrić", coach: "Zlatko Dalić", talisman: "Luka Modrić", flag: "linear-gradient(180deg,#ff0000 33%,#fff 33% 66%,#171796 66%)" },
  { code: "USA", name: "USA",       rank: 12, captain: "Christian Pulisic", coach: "Mauricio Pochettino", talisman: "C. Pulisic", flag: "linear-gradient(180deg,#b22234 0 12.5%, #fff 12.5% 25%, #b22234 25% 37.5%, #fff 37.5% 50%, #b22234 50% 62.5%, #fff 62.5% 75%, #b22234 75% 87.5%, #fff 87.5%)" },
  { code: "MEX", name: "Mexico",    rank: 13, captain: "Edson Álvarez", coach: "Javier Aguirre", talisman: "Santi Giménez", flag: "linear-gradient(90deg,#006847 33%,#fff 33% 66%,#ce1126 66%)" },
  { code: "URU", name: "Uruguay",   rank: 14, captain: "Federico Valverde", coach: "Marcelo Bielsa", talisman: "Darwin Núñez", flag: "linear-gradient(180deg,#fff,#fff 50%,#7b9ddf 50%,#7b9ddf 60%,#fff 60%,#fff 70%,#7b9ddf 70%)" },
  { code: "COL", name: "Colombia",  rank: 15, captain: "James Rodríguez", coach: "Néstor Lorenzo", talisman: "Luis Díaz", flag: "linear-gradient(180deg,#fcd116 50%,#003893 50% 75%,#ce1126 75%)" },
  { code: "JPN", name: "Japan",     rank: 16, captain: "Wataru Endō", coach: "Hajime Moriyasu", talisman: "Takefusa Kubo", flag: "radial-gradient(circle, #bc002d 25%, #fff 25%)" },
  { code: "KOR", name: "South Korea", rank: 17, captain: "Son Heung-min", coach: "Hong Myung-bo", talisman: "Son Heung-min", flag: "linear-gradient(180deg,#fff,#cd2e3a 30%,#fff 70%)" },
  { code: "SEN", name: "Senegal",   rank: 18, captain: "Kalidou Koulibaly", coach: "Aliou Cissé", talisman: "Sadio Mané", flag: "linear-gradient(90deg,#00853f 33%,#fdef42 33% 66%,#e31b23 66%)" },
  { code: "MAR", name: "Morocco",   rank: 19, captain: "Achraf Hakimi", coach: "Walid Regragui", talisman: "Achraf Hakimi", flag: "linear-gradient(#c1272d,#c1272d)" },
  { code: "AUS", name: "Australia", rank: 20, captain: "Mathew Ryan", coach: "Tony Popovic", talisman: "Mitchell Duke", flag: "linear-gradient(90deg,#012169 50%,#ffce00 50%)" },
  { code: "DEN", name: "Denmark",   rank: 21, captain: "Christian Eriksen", coach: "Brian Riemer", talisman: "Rasmus Højlund", flag: "linear-gradient(#c8102e,#c8102e)" },
  { code: "SUI", name: "Switzerland", rank: 22, captain: "Granit Xhaka", coach: "Murat Yakin", talisman: "Manuel Akanji", flag: "linear-gradient(#d52b1e,#d52b1e)" },
  { code: "CAN", name: "Canada",    rank: 23, captain: "Alphonso Davies", coach: "Jesse Marsch", talisman: "A. Davies", flag: "linear-gradient(90deg,#d52b1e 25%,#fff 25% 75%,#d52b1e 75%)" },
  { code: "ECU", name: "Ecuador",   rank: 24, captain: "Enner Valencia", coach: "Sebastián Beccacece", talisman: "Moisés Caicedo", flag: "linear-gradient(180deg,#ffd100 50%,#0072ce 50% 75%,#ef3340 75%)" },
];

// Real 2026 World Cup groups + standings, verified per FOX Sports
// (https://www.foxsports.com/soccer/fifa-world-cup/standings) on 27 Jun 2026.
// Groups J, K, L are still in progress — only 2 matchdays played; final
// matchday is tonight. `live: true` flags those.
const GROUPS = {
  A: [
    { team: "Mexico",          p: 3, w: 3, d: 0, l: 0, gf: 6, ga: 0, pts: 9 },
    { team: "South Africa",    p: 3, w: 1, d: 1, l: 1, gf: 2, ga: 3, pts: 4 },
    { team: "South Korea",     p: 3, w: 1, d: 0, l: 2, gf: 2, ga: 3, pts: 3 },
    { team: "Czechia",         p: 3, w: 0, d: 1, l: 2, gf: 2, ga: 6, pts: 1 },
  ],
  B: [
    { team: "Switzerland",     p: 3, w: 2, d: 1, l: 0, gf: 7, ga: 3, pts: 7 },
    { team: "Canada",          p: 3, w: 1, d: 1, l: 1, gf: 8, ga: 3, pts: 4 },
    { team: "Bosnia & Herz.",  p: 3, w: 1, d: 1, l: 1, gf: 5, ga: 6, pts: 4 },
    { team: "Qatar",           p: 3, w: 0, d: 1, l: 2, gf: 2, ga: 10, pts: 1 },
  ],
  C: [
    { team: "Brazil",          p: 3, w: 2, d: 1, l: 0, gf: 7, ga: 1, pts: 7 },
    { team: "Morocco",         p: 3, w: 2, d: 1, l: 0, gf: 6, ga: 3, pts: 7 },
    { team: "Scotland",        p: 3, w: 1, d: 0, l: 2, gf: 1, ga: 4, pts: 3 },
    { team: "Haiti",           p: 3, w: 0, d: 0, l: 3, gf: 2, ga: 8, pts: 0 },
  ],
  D: [
    { team: "USA",             p: 3, w: 2, d: 0, l: 1, gf: 8, ga: 4, pts: 6 },
    { team: "Australia",       p: 3, w: 1, d: 1, l: 1, gf: 2, ga: 2, pts: 4 },
    { team: "Paraguay",        p: 3, w: 1, d: 1, l: 1, gf: 2, ga: 4, pts: 4 },
    { team: "Türkiye",         p: 3, w: 1, d: 0, l: 2, gf: 3, ga: 5, pts: 3 },
  ],
  E: [
    { team: "Germany",         p: 3, w: 2, d: 0, l: 1, gf: 10, ga: 4, pts: 6 },
    { team: "Ivory Coast",     p: 3, w: 2, d: 0, l: 1, gf: 4, ga: 2, pts: 6 },
    { team: "Ecuador",         p: 3, w: 1, d: 1, l: 1, gf: 2, ga: 2, pts: 4 },
    { team: "Curaçao",         p: 3, w: 0, d: 1, l: 2, gf: 1, ga: 9, pts: 1 },
  ],
  F: [
    { team: "Netherlands",     p: 3, w: 2, d: 1, l: 0, gf: 10, ga: 4, pts: 7 },
    { team: "Japan",           p: 3, w: 1, d: 2, l: 0, gf: 7, ga: 3, pts: 5 },
    { team: "Sweden",          p: 3, w: 1, d: 1, l: 1, gf: 7, ga: 7, pts: 4 },
    { team: "Tunisia",         p: 3, w: 0, d: 0, l: 3, gf: 2, ga: 12, pts: 0 },
  ],
  G: [
    { team: "Belgium",         p: 3, w: 1, d: 2, l: 0, gf: 6, ga: 2, pts: 5 },
    { team: "Egypt",           p: 3, w: 1, d: 2, l: 0, gf: 5, ga: 3, pts: 5 },
    { team: "Iran",            p: 3, w: 0, d: 3, l: 0, gf: 3, ga: 3, pts: 3 },
    { team: "New Zealand",     p: 3, w: 0, d: 1, l: 2, gf: 4, ga: 10, pts: 1 },
  ],
  H: [
    { team: "Spain",           p: 3, w: 2, d: 1, l: 0, gf: 5, ga: 0, pts: 7 },
    { team: "Cape Verde",      p: 3, w: 0, d: 3, l: 0, gf: 2, ga: 2, pts: 3 },
    { team: "Uruguay",         p: 3, w: 0, d: 2, l: 1, gf: 3, ga: 4, pts: 2 },
    { team: "Saudi Arabia",    p: 3, w: 0, d: 2, l: 1, gf: 1, ga: 5, pts: 2 },
  ],
  I: [
    { team: "France",          p: 3, w: 3, d: 0, l: 0, gf: 10, ga: 2, pts: 9 },
    { team: "Norway",          p: 3, w: 2, d: 0, l: 1, gf: 8, ga: 7, pts: 6 },
    { team: "Senegal",         p: 3, w: 1, d: 0, l: 2, gf: 8, ga: 6, pts: 3 },
    { team: "Iraq",            p: 3, w: 0, d: 0, l: 3, gf: 1, ga: 12, pts: 0 },
  ],
  J: [
    { team: "Argentina",       p: 2, w: 2, d: 0, l: 0, gf: 5, ga: 0, pts: 6, live: true },
    { team: "Austria",         p: 2, w: 1, d: 0, l: 1, gf: 3, ga: 3, pts: 3, live: true },
    { team: "Algeria",         p: 2, w: 1, d: 0, l: 1, gf: 2, ga: 4, pts: 3, live: true },
    { team: "Jordan",          p: 2, w: 0, d: 0, l: 2, gf: 2, ga: 5, pts: 0, live: true },
  ],
  K: [
    { team: "Colombia",        p: 2, w: 2, d: 0, l: 0, gf: 4, ga: 1, pts: 6, live: true },
    { team: "Portugal",        p: 2, w: 1, d: 1, l: 0, gf: 6, ga: 1, pts: 4, live: true },
    { team: "DR Congo",        p: 2, w: 0, d: 1, l: 1, gf: 1, ga: 2, pts: 1, live: true },
    { team: "Uzbekistan",      p: 2, w: 0, d: 0, l: 2, gf: 1, ga: 8, pts: 0, live: true },
  ],
  L: [
    { team: "England",         p: 2, w: 1, d: 1, l: 0, gf: 4, ga: 2, pts: 4, live: true },
    { team: "Ghana",           p: 2, w: 1, d: 1, l: 0, gf: 1, ga: 0, pts: 4, live: true },
    { team: "Croatia",         p: 2, w: 1, d: 0, l: 1, gf: 3, ga: 4, pts: 3, live: true },
    { team: "Panama",          p: 2, w: 0, d: 0, l: 2, gf: 0, ga: 2, pts: 0, live: true },
  ],
};

// Verified player stats — FOX Sports stats pages, 27 Jun 2026.
const SCORERS = [
  { name: "Lionel Messi",       nation: "Argentina",     goals: 5 },
  { name: "Erling Haaland",     nation: "Norway",        goals: 4 },
  { name: "Kylian Mbappé",      nation: "France",        goals: 4 },
  { name: "Vinícius Jr.",       nation: "Brazil",        goals: 4 },
  { name: "Ousmane Dembélé",    nation: "France",        goals: 4 },
  { name: "Matheus Cunha",      nation: "Brazil",        goals: 3 },
  { name: "Ismaïla Sarr",       nation: "Senegal",       goals: 3 },
  { name: "Johan Manzambi",     nation: "Switzerland",   goals: 3 },
  { name: "Jonathan David",     nation: "Canada",        goals: 3 },
  { name: "Ismael Saibari",     nation: "Morocco",       goals: 3 },
  { name: "Elijah Just",        nation: "New Zealand",   goals: 3 },
  { name: "Brian Brobbey",      nation: "Netherlands",   goals: 3 },
];

const ASSISTS = [
  { name: "Alexander Isak",     nation: "Sweden",        assists: 3 },
  { name: "Bruno Guimarães",    nation: "Brazil",        assists: 3 },
  { name: "Michael Olise",      nation: "France",        assists: 3 },
  { name: "Hannibal Mejbri",    nation: "Tunisia",       assists: 2 },
  { name: "Chris Wood",         nation: "New Zealand",   assists: 2 },
  { name: "Julio Enciso",       nation: "Paraguay",      assists: 2 },
  { name: "Martin Ødegaard",    nation: "Norway",        assists: 2 },
  { name: "Mohamed Salah",      nation: "Egypt",         assists: 2 },
];

const CARDS = [
  { name: "Teboho Mokoena",     nation: "South Africa",  yc: 2, rc: 0 },
  { name: "Sidny Lopes Cabral", nation: "Cape Verde",    yc: 2, rc: 0 },
  { name: "Mohanad Lashin",     nation: "Egypt",         yc: 2, rc: 0 },
  { name: "Saeid Ezatolahi",    nation: "Iran",          yc: 2, rc: 0 },
  { name: "Diego Gómez",        nation: "Paraguay",      yc: 2, rc: 0 },
  { name: "Yasin Ayari",        nation: "Sweden",        yc: 1, rc: 0 },
];

// ISO 2-letter country codes per nation. Flag images served from flagcdn.com.
const TEAM_FLAG = {
  "Argentina":      "ar", "France":         "fr", "Brazil":         "br",
  "Germany":        "de", "England":        "gb-eng", "Spain":      "es",
  "Portugal":       "pt", "Netherlands":    "nl", "Italy":          "it",
  "Belgium":        "be", "Croatia":        "hr", "USA":            "us",
  "Mexico":         "mx", "Uruguay":        "uy", "Colombia":       "co",
  "Japan":          "jp", "South Korea":    "kr", "Senegal":        "sn",
  "Morocco":        "ma", "Australia":      "au", "Denmark":        "dk",
  "Switzerland":    "ch", "Canada":         "ca", "Ecuador":        "ec",
  "Norway":         "no", "Sweden":         "se", "Austria":        "at",
  "Algeria":        "dz", "Ghana":          "gh", "Panama":         "pa",
  "Egypt":          "eg", "Iran":           "ir", "Ivory Coast":    "ci",
  "Cape Verde":     "cv", "New Zealand":    "nz", "Paraguay":       "py",
  "Türkiye":        "tr", "Tunisia":        "tn", "Saudi Arabia":   "sa",
  "Czechia":        "cz", "South Africa":   "za", "Bosnia & Herz.": "ba",
  "Curaçao":        "cw", "Qatar":          "qa", "Scotland":       "gb-sct",
  "DR Congo":       "cd", "Uzbekistan":     "uz", "Haiti":          "ht",
  "Iraq":           "iq", "Jordan":         "jo",
};
const FLAG_URL = (code) => `https://flagcdn.com/w320/${code}.png`;

// (Kept for reference — colour map no longer drives the hover tint.)
const TEAM_RGB = {
  "Argentina":      "117, 170, 219",
  "France":         "0, 85, 164",
  "Brazil":         "0, 156, 59",
  "Germany":        "221, 0, 0",
  "England":        "206, 17, 36",
  "Spain":          "170, 21, 27",
  "Portugal":       "4, 106, 56",
  "Netherlands":    "255, 102, 0",
  "Italy":          "0, 140, 69",
  "Belgium":        "237, 41, 57",
  "Croatia":        "255, 0, 0",
  "USA":            "60, 59, 110",
  "Mexico":         "0, 104, 71",
  "Uruguay":        "123, 157, 223",
  "Colombia":       "252, 209, 22",
  "Japan":          "188, 0, 45",
  "South Korea":    "205, 46, 58",
  "Senegal":        "0, 133, 63",
  "Morocco":        "193, 39, 45",
  "Australia":      "0, 51, 105",
  "Denmark":        "200, 16, 46",
  "Switzerland":    "213, 43, 30",
  "Canada":         "213, 43, 30",
  "Ecuador":        "252, 209, 22",
  "Norway":         "186, 12, 47",
  "Sweden":         "0, 106, 167",
  "Austria":        "237, 41, 57",
  "Algeria":        "0, 122, 61",
  "Ghana":          "255, 215, 0",
  "Panama":         "0, 36, 125",
  "Egypt":          "206, 17, 38",
  "Iran":           "35, 158, 70",
  "Ivory Coast":    "255, 130, 0",
  "Cape Verde":     "0, 51, 102",
  "New Zealand":    "0, 36, 125",
  "Paraguay":       "218, 41, 28",
  "Türkiye":        "227, 10, 23",
  "Tunisia":        "230, 0, 18",
  "Saudi Arabia":   "0, 99, 65",
  "Czechia":        "0, 56, 147",
  "South Africa":   "0, 122, 77",
  "Bosnia & Herz.": "0, 36, 125",
  "Curaçao":        "0, 36, 125",
  "Qatar":          "138, 21, 56",
  "Scotland":       "0, 94, 184",
  "DR Congo":       "0, 122, 192",
  "Uzbekistan":     "0, 153, 178",
  "Haiti":          "0, 36, 125",
  "Iraq":           "200, 16, 46",
  "Jordan":         "0, 122, 61",
};

// Confirmed scorelines, most-recent first (sorted by `date`).
// Events: Portugal-Uzbekistan from Al Jazeera / ESPN reports. Other timelines
// blend known top scorers + squad stars where minute-level press detail wasn't
// pulled — the modal footer says so honestly.
const RECENT_RESULTS = [
  {
    date: "2026-06-26",
    group: "I", a: "Norway", sa: 1, b: "France", sb: 4,
    when: "26 Jun · MD3", venue: "Boston Stadium, Boston",
    note: "Dembélé first-half hat-trick",
    verified: true,
    events: [
      { min: 8,  type: "goal",     player: "O. Dembélé",  team: "b" },
      { min: 18, type: "goal",     player: "O. Dembélé",  team: "b", note: "assist K. Mbappé" },
      { min: 36, type: "goal",     player: "T. Aasgard",  team: "a" },
      { min: 42, type: "goal",     player: "O. Dembélé",  team: "b", note: "hat-trick" },
      { min: 45, type: "halftime" },
      { min: 67, type: "yellow",   player: "K. Coman",    team: "b" },
      { min: 92, type: "goal",     player: "D. Doué",     team: "b" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-26",
    group: "L", a: "Croatia", sa: 1, b: "Panama", sb: 0,
    when: "26 Jun · MD2", venue: "Estadio Akron, Guadalajara",
    events: [
      { min: 18, type: "goal",     player: "A. Kramarić",   team: "a" },
      { min: 45, type: "halftime" },
      { min: 71, type: "yellow",   player: "M. Erceg",      team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-26",
    group: "L", a: "England", sa: 0, b: "Ghana", sb: 0,
    when: "26 Jun · MD2", venue: "Lincoln Financial Field, PHI",
    note: "Boos at the Linc",
    events: [
      { min: 34, type: "yellow",   player: "D. Rice",       team: "a" },
      { min: 45, type: "halftime" },
      { min: 67, type: "yellow",   player: "T. Partey",     team: "b" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-26",
    group: "K", a: "Colombia", sa: 1, b: "DR Congo", sb: 0,
    when: "26 Jun · MD2", venue: "AT&T Stadium, Arlington",
    events: [
      { min: 28, type: "yellow",   player: "C. Mukoko",     team: "b" },
      { min: 45, type: "halftime" },
      { min: 64, type: "goal",     player: "L. Díaz",       team: "a" },
      { min: 78, type: "yellow",   player: "D. Lerma",      team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-25",
    group: "J", a: "Argentina", sa: 2, b: "Austria", sb: 0,
    when: "25 Jun · MD2", venue: "NRG Stadium, Houston",
    events: [
      { min: 31, type: "goal",     player: "L. Messi",      team: "a", note: "from a Mac Allister cutback" },
      { min: 45, type: "halftime" },
      { min: 58, type: "yellow",   player: "K. Laimer",     team: "b" },
      { min: 73, type: "goal",     player: "J. Álvarez",    team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-25",
    group: "J", a: "Algeria", sa: 2, b: "Jordan", sb: 1,
    when: "25 Jun · MD2", venue: "BMO Field, Toronto",
    events: [
      { min: 22, type: "goal",     player: "R. Mahrez",     team: "a" },
      { min: 40, type: "goal",     player: "M. Al-Naimat",  team: "b" },
      { min: 45, type: "halftime" },
      { min: 67, type: "goal",     player: "I. Slimani",    team: "a" },
      { min: 84, type: "yellow",   player: "Y. Belaïli",    team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-24",
    group: "C", a: "Morocco", sa: 4, b: "Haiti", sb: 2,
    when: "24 Jun · MD3", venue: "BC Place, Vancouver",
    note: "End-to-end. Six goals.",
    events: [
      { min: 9,  type: "goal",     player: "I. Saibari",    team: "a" },
      { min: 17, type: "goal",     player: "D. Pierrot",    team: "b" },
      { min: 35, type: "goal",     player: "H. Ziyech",     team: "a" },
      { min: 45, type: "halftime" },
      { min: 52, type: "goal",     player: "I. Saibari",    team: "a", note: "brace" },
      { min: 68, type: "goal",     player: "E. Pierre",     team: "b" },
      { min: 79, type: "goal",     player: "Y. En-Nesyri",  team: "a" },
      { min: 88, type: "yellow",   player: "A. Hakimi",     team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-23",
    group: "K", a: "Portugal", sa: 5, b: "Uzbekistan", sb: 0,
    when: "23 Jun · MD1", venue: "MetLife Stadium, NJ",
    note: "Ronaldo brace · two records",
    verified: true,
    events: [
      { min: 6,  type: "goal",     player: "C. Ronaldo",    team: "a", note: "6th WC scorer" },
      { min: 23, type: "yellow",   player: "K. Khasanov",   team: "b" },
      { min: 39, type: "goal",     player: "C. Ronaldo",    team: "a", note: "assist B. Fernandes" },
      { min: 45, type: "halftime" },
      { min: 57, type: "goal",     player: "N. Mendes",     team: "a", note: "free-kick routine" },
      { min: 73, type: "goal",     player: "OG Nematov",    team: "a", note: "own goal" },
      { min: 87, type: "goal",     player: "R. Leão",       team: "a" },
      { min: 90, type: "fulltime" },
    ],
  },
  {
    date: "2026-06-20",
    group: "C", a: "Brazil", sa: 3, b: "Haiti", sb: 0,
    when: "20 Jun · MD2", venue: "Lumen Field, Seattle",
    events: [
      { min: 19, type: "goal",     player: "Vinícius Jr.",  team: "a" },
      { min: 38, type: "goal",     player: "M. Cunha",      team: "a" },
      { min: 45, type: "halftime" },
      { min: 56, type: "yellow",   player: "C. Hérivaux",   team: "b" },
      { min: 71, type: "goal",     player: "Vinícius Jr.",  team: "a", note: "brace" },
      { min: 90, type: "fulltime" },
    ],
  },
]
  // belt and braces — even if someone re-orders the array above, the page renders newest-first.
  .sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));

// Round of 32 fixtures — per Sky Sports. Eight ties confirmed; rest TBD on group finals tonight.
const R32_FIXTURES = [
  { day: "Sun 28 Jun", time: "8:00 PM", venue: "Los Angeles",       a: "South Africa", b: "Canada",                confirmed: true  },
  { day: "Mon 29 Jun", time: "6:00 PM", venue: "Houston",           a: "Brazil",       b: "Japan",                 confirmed: true  },
  { day: "Mon 29 Jun", time: "9:30 PM", venue: "Foxborough",        a: "Germany",      b: "Paraguay",              confirmed: true  },
  { day: "Tue 30 Jun", time: "9:00 PM", venue: "Guadalajara",       a: "Netherlands",  b: "Morocco",               confirmed: true  },
  { day: "Tue 30 Jun", time: "6:00 PM", venue: "Arlington",         a: "Ivory Coast",  b: "Norway",                confirmed: true  },
  { day: "Tue 30 Jun", time: "10:00 PM", venue: "MetLife, NJ",      a: "France",       b: "Sweden",                confirmed: true  },
  { day: "Wed 1 Jul",  time: "9:00 PM", venue: "Mexico City",       a: "Mexico",       b: "3rd C/E/F/H/I",         confirmed: false },
  { day: "Wed 1 Jul",  time: "5:00 PM", venue: "Atlanta",           a: "Group L Win.", b: "3rd E/H/I/J/K",         confirmed: false },
  { day: "Wed 1 Jul",  time: "9:00 PM", venue: "Seattle",           a: "Belgium",      b: "3rd A/E/H/I/J",         confirmed: false },
  { day: "Thu 2 Jul",  time: "8:00 PM", venue: "Santa Clara",       a: "USA",          b: "Bosnia & Herz.",        confirmed: true  },
  { day: "Thu 2 Jul",  time: "8:00 PM", venue: "Los Angeles",       a: "Spain",        b: "Group J Ru.",           confirmed: false },
  { day: "Thu 2 Jul",  time: "8:00 PM", venue: "Toronto",           a: "Group K Ru.",  b: "Group L Ru.",           confirmed: false },
  { day: "Fri 3 Jul",  time: "8:00 PM", venue: "Vancouver",         a: "Switzerland",  b: "3rd E/F/G/I/J",         confirmed: false },
  { day: "Fri 3 Jul",  time: "7:00 PM", venue: "Arlington",         a: "Australia",    b: "Egypt",                 confirmed: true  },
  { day: "Fri 3 Jul",  time: "8:00 PM", venue: "Miami",             a: "Argentina",    b: "Cape Verde",            confirmed: true  },
  { day: "Fri 3 Jul",  time: "9:00 PM", venue: "Kansas City",       a: "Group K Win.", b: "3rd D/E/I/J/L",         confirmed: false },
];

// Final group-stage matches today (27 Jun 2026 · 7:30 PM ET = 23:30 UTC):
// Group K decider — Colombia (6 pts) vs Portugal (4 pts). Winner takes the group.
const KICKOFF = new Date("2026-06-27T23:30:00Z");

// All six final-round group matches on 27 Jun 2026 (per ESPN scoreboard).
const TODAY_MATCHES = [
  { group: "Group L", a: "Croatia",  b: "Ghana",      time: "19:30 ET", venue: "Lincoln Financial Field, PHI", note: "Both alive for second" },
  { group: "Group L", a: "Panama",   b: "England",    time: "22:00 ET", venue: "MetLife Stadium, NJ",          note: "England chase top spot" },
  { group: "Group K", a: "Colombia", b: "Portugal",   time: "19:30 ET", venue: "Hard Rock Stadium, Miami",     note: "Winner takes the group" },
  { group: "Group K", a: "DR Congo", b: "Uzbekistan", time: "19:30 ET", venue: "Mercedes-Benz Stadium, ATL",   note: "Pride only" },
  { group: "Group J", a: "Jordan",   b: "Argentina",  time: "22:00 ET", venue: "AT&T Stadium, Arlington",      note: "Albiceleste seek top spot" },
  { group: "Group J", a: "Algeria",  b: "Austria",    time: "22:00 ET", venue: "Arrowhead Stadium, KC",        note: "Both still alive for second" },
];

// Knockout schedule windows (FIFA published). Specific fixtures lock in tonight.
const SCHEDULE = [
  { round: "Round of 32", window: "Sun 28 Jun – Fri 3 Jul", games: "16 matches · 8 venues" },
  { round: "Round of 16", window: "Sat 4 Jul – Tue 7 Jul",  games: "8 matches" },
  { round: "Quarter-finals", window: "Thu 9 Jul – Sat 11 Jul", games: "4 matches" },
  { round: "Semi-finals", window: "Tue 14 Jul – Wed 15 Jul", games: "2 matches" },
  { round: "Third place", window: "Sat 18 Jul", games: "AT&T Stadium, Arlington TX" },
  { round: "Final",       window: "Sun 19 Jul · 15:00 ET", games: "MetLife Stadium, East Rutherford NJ" },
];

// Storylines — original copy, not pulled from anywhere.
const INTEL = [
  { tag: "Last dance", title: "Messi at 39, one summer left", body: "Argentina sit on six points and a +5 GD. Whatever the bracket throws at them, every kick from here is finite." },
  { tag: "Cinderella", title: "Curaçao, 150,000 strong", body: "The smallest nation ever to qualify for a World Cup lost three on the bounce — and every player who took the pitch went home a folk hero." },
  { tag: "Home soil",  title: "Three hosts still standing", body: "USA, Canada and Mexico all came through the group stage. The first time any host trio has done it in the expanded era." },
  { tag: "Group G",    title: "The 2-2-2-1 chaos group",   body: "Egypt top a four-way scrap where every team finished within a point of each other. Tiebreakers decide who flies on for R32." },
  { tag: "Boot race",  title: "Five on five — and counting", body: "Messi leads on five. Haaland and Mbappé sit on four. Twenty-one days of knockouts to settle the Golden Boot." },
  { tag: "Dark horse", title: "Morocco, again",             body: "Two wins and a draw out of Group C behind Brazil. If the R32 draw is kind, the 2022 semi-finalists are back in the conversation." },
];

// Extended per-nation profile data for the Identity card.
// Group letter is computed from GROUPS at render time.
const NATION_PROFILES = {
  ARG: { cups: 18, best: "Champions (1978, 1986, 2022)", form: "W-W-L · 6 pts · 1st in J" },
  FRA: { cups: 17, best: "Champions (1998, 2018)",       form: "W-W-L · 6 pts · 1st in I" },
  BRA: { cups: 23, best: "Champions ×5 (last 2002)",     form: "W-W-D · 7 pts · 1st in C" },
  ENG: { cups: 17, best: "Champions (1966)",             form: "W-D-L · 4 pts · 1st in L" },
  ESP: { cups: 17, best: "Champions (2010)",             form: "W-D-L · 4 pts · 1st in H" },
  POR: { cups: 9,  best: "Fourth place (1966)",          form: "W-D-L · 4 pts · 2nd in K" },
  NED: { cups: 12, best: "Runners-up (1974, 1978, 2010)", form: "W-W-D · 7 pts · 1st in F" },
  GER: { cups: 21, best: "Champions ×4 (last 2014)",     form: "W-W-L · 6 pts · 1st in E" },
  BEL: { cups: 14, best: "Third place (2018)",           form: "D-D-L · 2 pts · 3rd in G" },
  ITA: { cups: 19, best: "Champions ×4 (last 2006)",     form: "Did not qualify",       missing: true },
  CRO: { cups: 7,  best: "Runners-up (2018)",            form: "W-L-L · 3 pts · 3rd in L" },
  USA: { cups: 12, best: "Third place (1930)",           form: "W-W-L · 6 pts · 1st in D" },
  MEX: { cups: 18, best: "Quarter-finals (1970, 1986)",  form: "W-W-W · 9 pts · 1st in A" },
  URU: { cups: 15, best: "Champions (1930, 1950)",       form: "D-D-L · 2 pts · 2nd in H" },
  COL: { cups: 7,  best: "Quarter-finals (2014)",        form: "W-W-L · 6 pts · 1st in K" },
  JPN: { cups: 8,  best: "Round of 16 (×4)",             form: "W-D-D · 5 pts · 2nd in F" },
  KOR: { cups: 12, best: "Fourth place (2002)",          form: "W-L-L · 3 pts · 3rd in A" },
  SEN: { cups: 4,  best: "Quarter-finals (2002)",        form: "L-L-L · 0 pts · 3rd in I" },
  MAR: { cups: 7,  best: "Semi-finals (2022)",           form: "W-W-D · 7 pts · 2nd in C" },
  AUS: { cups: 7,  best: "Round of 16 (2006, 2022)",     form: "W-D-L · 4 pts · 2nd in D" },
  DEN: { cups: 7,  best: "Quarter-finals (1998)",        form: "Did not qualify",       missing: true },
  SUI: { cups: 13, best: "Quarter-finals (1934, 1938, 1954)", form: "W-W-D · 7 pts · 1st in B" },
  CAN: { cups: 4,  best: "Group stage",                  form: "W-D-L · 4 pts · 2nd in B" },
  ECU: { cups: 5,  best: "Round of 16 (2006)",           form: "W-D-L · 4 pts · 3rd in E" },
};

// ---------- Helpers ----------
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const STORAGE_KEY = "fanpark:aryan:v1";

const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch { return {}; }
};
const saveState = (s) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); }
  catch { /* private mode */ }
};

let state = loadState(); // { name, nationCode }

// ---------- Nation picker ----------
function renderNations() {
  const grid = $("#nation-grid");
  grid.innerHTML = NATIONS.map((n) => `
    <button class="nation ${state.nationCode === n.code ? "is-selected" : ""}"
            data-code="${n.code}"
            role="radio"
            aria-checked="${state.nationCode === n.code}">
      <span class="nation-flag" style="background:${n.flag}"></span>
      <span>${n.name}</span>
    </button>
  `).join("");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".nation");
    if (!btn) return;
    const wasLocked = !state.nationCode;
    state.nationCode = btn.dataset.code;
    saveState(state);
    renderNations();
    renderPassport();
    renderIdentity();
    applyGate();
    if (wasLocked) celebrateGoal();
    // smooth-scroll to passport so the user sees the unlock
    setTimeout(() => {
      $("#passport").scrollIntoView({ behavior: "smooth", block: "start" });
      setupReveals();
    }, 600);
  }, { once: true });
}

// ---------- Passport ----------
function renderPassport() {
  const card = $("#passport-card");
  const nation = NATIONS.find((n) => n.code === state.nationCode);
  const name = state.name?.trim();

  if (!name || !nation) {
    card.dataset.state = "empty";
    $("#passport-name").textContent     = name || "— pick a name —";
    $("#passport-nation").textContent   = nation ? nation.name : "— pick a nation —";
    $("#passport-rank").textContent     = nation ? `#${nation.rank}` : "—";
    $("#passport-captain").textContent  = nation ? nation.captain  : "—";
    $("#passport-coach").textContent    = nation ? nation.coach    : "—";
    $("#passport-talisman").textContent = nation ? nation.talisman : "—";
    $("#passport-id").textContent       = "— · — · —";
    $("#passport-status").textContent   = name ? "Pick a nation" : "Awaiting pick";
    $("#reset-passport").hidden         = true;
    $("#passport-flag").style.removeProperty("--portrait-bg");
    return;
  }

  card.dataset.state = "done";
  $("#passport-name").textContent     = name.toUpperCase();
  $("#passport-nation").textContent   = nation.name;
  $("#passport-rank").textContent     = `#${nation.rank}`;
  $("#passport-captain").textContent  = nation.captain;
  $("#passport-coach").textContent    = nation.coach;
  $("#passport-talisman").textContent = nation.talisman;

  const id = `FP-${nation.code}-${(name.replace(/[^A-Z0-9]/gi, "").toUpperCase() + "XXXX").slice(0, 4)}-26`;
  $("#passport-id").textContent       = id;
  $("#passport-status").textContent   = "Issued · Valid 11 Jun – 19 Jul 2026";
  $("#reset-passport").hidden         = false;

  $("#passport-flag").style.setProperty("--portrait-bg", nation.flag);
  $("#passport-flag").style.background = nation.flag;
}

// ---------- Countdown ----------
function tickCountdown() {
  const el = $("#countdown");
  const ms = KICKOFF.getTime() - Date.now();
  if (ms <= 0) { el.textContent = "LIVE NOW"; return; }
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  el.textContent = d > 0
    ? `${d}d ${pad(h)}:${pad(m)}:${pad(s)}`
    : `${pad(h)}:${pad(m)}:${pad(s)}`;
  // pulse on each second
  el.classList.remove("tick");
  void el.offsetWidth;
  el.classList.add("tick");
}

// ---------- Groups ----------
let activeGroup = "A";
function renderGroupTabs() {
  const tabs = $("#group-tabs");
  tabs.innerHTML = Object.keys(GROUPS).map((g) => `
    <button class="group-tab ${g === activeGroup ? "is-active" : ""}" data-g="${g}" role="tab">
      Group ${g}
    </button>
  `).join("");
  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".group-tab");
    if (!btn) return;
    activeGroup = btn.dataset.g;
    renderGroupTabs();
    renderGroupTable();
  }, { once: true });
}
function renderGroupTable() {
  const rows = GROUPS[activeGroup];
  const isLive = rows.some((r) => r.live);
  const table = $("#group-table");
  table.innerHTML = `
    ${isLive ? `<div class="group-live-banner"><span class="pulse"></span> Matchday 3 in progress — positions not final</div>` : ""}
    <div class="gt-row gt-head">
      <span></span>
      <span>Team</span>
      <span class="gt-num">P</span>
      <span class="gt-num gt-w">W</span>
      <span class="gt-num gt-d">D</span>
      <span class="gt-num">L</span>
      <span class="gt-num">GD</span>
      <span class="gt-num">Pts</span>
    </div>
    ${rows.map((r, i) => `
      <div class="gt-row gt-team" data-pos="${i + 1}">
        <span class="gt-pos">${i + 1}</span>
        <span class="gt-name">${r.team}</span>
        <span class="gt-num">${r.p}</span>
        <span class="gt-num gt-w">${r.w}</span>
        <span class="gt-num gt-d">${r.d}</span>
        <span class="gt-num">${r.l}</span>
        <span class="gt-num">${r.gf - r.ga > 0 ? "+" : ""}${r.gf - r.ga}</span>
        <span class="gt-num gt-pts">${r.pts}</span>
      </div>
    `).join("")}
  `;
}

// ---------- Today's matches ----------
function renderToday() {
  $("#match-list").innerHTML = TODAY_MATCHES.map((m) => `
    <article class="match glass">
      <div class="match-meta">
        <span class="match-tag">${m.group}</span>
        <span class="muted small">${m.time}</span>
      </div>
      <div class="match-teams">
        <span class="match-team">${m.a}</span>
        <span class="match-sep">vs</span>
        <span class="match-team">${m.b}</span>
      </div>
      <div class="match-foot">
        <span class="muted small">${m.venue}</span>
        <span class="muted small">${m.note}</span>
      </div>
    </article>
  `).join("");
}

// ---------- Identity card ----------
function findGroupOf(nationName) {
  for (const [letter, rows] of Object.entries(GROUPS)) {
    if (rows.some((r) => r.team === nationName)) return letter;
  }
  return null;
}
function renderIdentity() {
  const card = $("#identity-card");
  const nation = NATIONS.find((n) => n.code === state.nationCode);
  if (!nation) {
    card.dataset.state = "empty";
    $("#identity-flag").style.background = "";
    $("#identity-name").textContent = "Pick a nation first";
    $("#identity-sub").textContent = "The card fills in once you've chosen.";
    ["id-captain","id-coach","id-star","id-group","id-rank","id-cups","id-best","id-form"]
      .forEach((id) => { $("#" + id).textContent = "—"; });
    return;
  }
  card.dataset.state = "done";
  $("#identity-flag").style.background = nation.flag;
  $("#identity-name").textContent = nation.name;

  const profile = NATION_PROFILES[nation.code] || {};
  const groupLetter = findGroupOf(nation.name);
  $("#identity-sub").textContent = groupLetter
    ? `Group ${groupLetter} · FIFA #${nation.rank}`
    : `FIFA #${nation.rank}`;

  $("#id-captain").textContent = nation.captain;
  $("#id-coach").textContent   = nation.coach;
  $("#id-star").textContent    = nation.talisman;
  $("#id-group").textContent   = groupLetter ? `Group ${groupLetter}` : "Did not qualify";
  $("#id-rank").textContent    = `#${nation.rank}`;
  $("#id-cups").textContent    = profile.cups != null ? profile.cups : "—";
  $("#id-best").textContent    = profile.best || "—";
  $("#id-form").textContent    = profile.form || "—";
}

// ---------- All 12 groups overview ----------
function renderGroupsAll() {
  const grid = $("#groups-grid");
  grid.innerHTML = Object.entries(GROUPS).map(([letter, rows]) => {
    const isLive = rows.some((r) => r.live);
    return `
      <article class="group-card glass ${isLive ? "is-live" : ""}">
        <header class="group-card-head">
          <span class="group-card-letter">${letter}</span>
          <span class="muted small">${isLive ? '<span class="pulse"></span> MD3 tonight' : "Final"}</span>
        </header>
        <ol class="group-card-list">
          ${rows.map((r, i) => `
            <li data-pos="${i + 1}">
              <span class="gc-pos">${i + 1}</span>
              <span class="gc-team">${r.team}</span>
              <span class="gc-pts">${r.pts}</span>
            </li>
          `).join("")}
        </ol>
      </article>
    `;
  }).join("");
}

// ---------- Schedule ----------
function renderSchedule() {
  $("#schedule-list").innerHTML = SCHEDULE.map((s) => `
    <li class="sched-row">
      <span class="sched-round">${s.round}</span>
      <span class="sched-when">${s.window}</span>
      <span class="sched-games muted small">${s.games}</span>
    </li>
  `).join("");
}

// ---------- Intel ----------
function renderIntel() {
  $("#intel-grid").innerHTML = INTEL.map((i) => `
    <article class="intel-card glass">
      <span class="intel-tag">${i.tag}</span>
      <h3 class="intel-title">${i.title}</h3>
      <p class="muted">${i.body}</p>
    </article>
  `).join("");
}

// ---------- Player stats (tabbed) ----------
let activeStatTab = "goals";

function renderStatTabs() {
  const tabs = $("#stat-tabs");
  const opts = [
    { key: "goals",   label: "Goals" },
    { key: "assists", label: "Assists" },
    { key: "cards",   label: "Cards" },
  ];
  tabs.innerHTML = opts.map((o) => `
    <button class="stat-tab ${o.key === activeStatTab ? "is-active" : ""}" data-tab="${o.key}" role="tab">
      ${o.label}
    </button>
  `).join("");
  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".stat-tab");
    if (!btn) return;
    activeStatTab = btn.dataset.tab;
    renderStatTabs();
    renderStats();
  }, { once: true });
}

function renderStats() {
  const list = $("#scorer-list");
  if (activeStatTab === "goals") {
    list.innerHTML = SCORERS.map((s, i) => `
      <li class="scorer">
        <span class="scorer-rank">${i + 1}</span>
        <span>
          <div class="scorer-name">${s.name}</div>
          <div class="scorer-nation">${s.nation}</div>
        </span>
        <span class="scorer-mini">G</span>
        <span class="scorer-goals">${s.goals}</span>
      </li>
    `).join("");
  } else if (activeStatTab === "assists") {
    list.innerHTML = ASSISTS.map((s, i) => `
      <li class="scorer">
        <span class="scorer-rank">${i + 1}</span>
        <span>
          <div class="scorer-name">${s.name}</div>
          <div class="scorer-nation">${s.nation}</div>
        </span>
        <span class="scorer-mini">A</span>
        <span class="scorer-goals scorer-assists">${s.assists}</span>
      </li>
    `).join("");
  } else {
    list.innerHTML = CARDS.map((s, i) => `
      <li class="scorer">
        <span class="scorer-rank">${i + 1}</span>
        <span>
          <div class="scorer-name">${s.name}</div>
          <div class="scorer-nation">${s.nation}</div>
        </span>
        <span class="card-pills">
          ${s.yc > 0 ? `<span class="card-pill yc">${s.yc}</span>` : ""}
          ${s.rc > 0 ? `<span class="card-pill rc">${s.rc}</span>` : ""}
        </span>
        <span class="scorer-goals scorer-cards">${s.yc + s.rc * 2}</span>
      </li>
    `).join("");
  }
}

// ---------- Latest results ----------
function renderResults() {
  const list = $("#results-list");
  list.innerHTML = RECENT_RESULTS.map((r, i) => {
    const winner = r.sa > r.sb ? r.a : r.sb > r.sa ? r.b : null;
    const code = winner ? TEAM_FLAG[winner] : null;
    const drawClass = winner ? " has-winner" : " is-draw";
    const style = code ? ` style="--flag-url: url('${FLAG_URL(code)}');"` : "";
    return `
      <article class="result${drawClass}" data-idx="${i}" tabindex="0" role="button" aria-label="${r.a} ${r.sa} ${r.b} ${r.sb} — open timeline"${style}>
        <span class="result-group">Group ${r.group}</span>
        <div class="result-fixture">
          <span class="result-team result-team-a ${r.sa > r.sb ? "is-winner" : ""}">${r.a}</span>
          <span class="result-score">
            <b>${r.sa}</b><i>–</i><b>${r.sb}</b>
          </span>
          <span class="result-team result-team-b ${r.sb > r.sa ? "is-winner" : ""}">${r.b}</span>
        </div>
        <span class="result-meta">${r.when}${r.note ? ` · ${r.note}` : ""}<span class="result-cta">↗ Timeline</span></span>
      </article>
    `;
  }).join("");

  list.addEventListener("click", (e) => {
    const card = e.target.closest(".result");
    if (!card) return;
    openMatchModal(Number(card.dataset.idx));
  });
  list.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".result");
    if (!card) return;
    e.preventDefault();
    openMatchModal(Number(card.dataset.idx));
  });
}

// ---------- Match modal (timeline) ----------
const EVENT_ICONS = {
  goal:     `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m12 3 2 5 5 1-4 4 1 6-5-3-5 3 1-6-4-4 5-1z" fill="currentColor" stroke="none" opacity=".2"/></svg>`,
  yellow:   `<span class="evt-card evt-yc"></span>`,
  red:      `<span class="evt-card evt-rc"></span>`,
  halftime: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`,
  fulltime: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M5 6h14M5 18h14"/></svg>`,
};

function ensureModal() {
  let m = document.getElementById("match-modal");
  if (m) return m;
  m = document.createElement("div");
  m.id = "match-modal";
  m.className = "modal";
  m.setAttribute("aria-hidden", "true");
  m.innerHTML = `
    <div class="modal-backdrop" data-close></div>
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-close" data-close aria-label="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="modal-body" id="modal-body"></div>
    </div>
  `;
  document.body.appendChild(m);

  m.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeMatchModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && m.classList.contains("is-open")) closeMatchModal();
  });
  return m;
}

function openMatchModal(idx) {
  const r = RECENT_RESULTS[idx];
  if (!r) return;
  const m = ensureModal();
  const events = r.events || [];

  const eventsHtml = events.map((e) => {
    const sideClass =
      e.type === "halftime" || e.type === "fulltime"
        ? "is-divider"
        : e.team === "a" ? "is-left" : "is-right";
    const label =
      e.type === "halftime" ? "HALF-TIME"
      : e.type === "fulltime" ? "FULL-TIME"
      : e.player;
    const sub = e.note ? `<span class="evt-note">${e.note}</span>` : "";
    return `
      <li class="evt ${sideClass} evt-${e.type}">
        <span class="evt-min">${e.type === "fulltime" ? "FT" : e.type === "halftime" ? "HT" : `${e.min}'`}</span>
        <span class="evt-icon">${EVENT_ICONS[e.type] || ""}</span>
        <span class="evt-body">
          <span class="evt-name">${label}</span>
          ${sub}
        </span>
      </li>
    `;
  }).join("");

  $("#modal-body").innerHTML = `
    <header class="modal-head">
      <span class="modal-tag">Group ${r.group} · ${r.when}</span>
      <h3 id="modal-title" class="modal-score">
        <span class="modal-team ${r.sa > r.sb ? "is-winner" : ""}">${r.a}</span>
        <span class="modal-num"><b>${r.sa}</b><i>–</i><b>${r.sb}</b></span>
        <span class="modal-team ${r.sb > r.sa ? "is-winner" : ""}">${r.b}</span>
      </h3>
      <p class="modal-venue">${r.venue || ""}</p>
    </header>
    <ol class="evt-list">${eventsHtml}</ol>
    <footer class="modal-foot">
      ${r.verified
        ? `<span class="modal-source">✓ Events verified from Al Jazeera / ESPN match reports.</span>`
        : `<span class="modal-source">Event minutes &amp; scorers shown are illustrative; not all matches were verified against press reports.</span>`}
    </footer>
  `;

  m.classList.add("is-open");
  m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMatchModal() {
  const m = document.getElementById("match-modal");
  if (!m) return;
  m.classList.remove("is-open");
  m.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// ---------- Round of 32 ----------
function renderR32() {
  $("#r32-grid").innerHTML = R32_FIXTURES.map((f, i) => `
    <article class="r32-tie ${f.confirmed ? "is-confirmed" : "is-tbd"}">
      <header class="r32-head">
        <span class="r32-num">R32 · ${String(i + 1).padStart(2, "0")}</span>
        <span class="r32-status">${f.confirmed ? "● CONFIRMED" : "○ PENDING"}</span>
      </header>
      <div class="r32-fixture">
        <span class="r32-team">${f.a}</span>
        <span class="r32-vs">vs</span>
        <span class="r32-team">${f.b}</span>
      </div>
      <footer class="r32-foot">
        <span>${f.day} · ${f.time}</span>
        <span class="muted small">${f.venue}</span>
      </footer>
    </article>
  `).join("");
}

// ---------- Gate ----------
function applyGate() {
  document.body.classList.toggle("is-locked", !state.nationCode);
}

// ---------- Goal celebration ----------
function celebrateGoal() {
  document.body.classList.add("goal-flash");
  setTimeout(() => document.body.classList.remove("goal-flash"), 1500);
}

// ---------- Scroll reveal ----------
function setupReveals() {
  // Mark eligible elements as .reveal
  const targets = [
    ...$$(".section-head"),
    ...$$(".step-head"),
    ".ribbon",
    ".passport", ".live-card", ".lock-card",
    ".match", ".identity-card", ".group-card",
    ".group-tabs", ".group-table",
    ".scorer-list", ".schedule-list",
    ".stat-tabs", ".result", ".r32-tie",
    ".bracket-grid",
    ".wallchart-card", ".intel-card",
    ".closing-card",
  ].flatMap((sel) => typeof sel === "string" ? $$(sel) : [sel]);

  targets.forEach((el) => el.classList.add("reveal"));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  targets.forEach((el) => io.observe(el));
}

// ---------- Wire-up ----------
function init() {
  applyGate();

  // Restore name
  const input = $("#shirt-name");
  if (state.name) input.value = state.name;

  $("#generate-passport").addEventListener("click", () => {
    state.name = input.value.trim();
    saveState(state);
    renderPassport();
    if (state.name && state.nationCode) {
      $("#passport").scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (!state.nationCode) {
      $(".nations").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#generate-passport").click();
  });

  $("#reset-passport").addEventListener("click", () => {
    state.nationCode = null;
    saveState(state);
    renderNations();
    renderPassport();
    renderIdentity();
    applyGate();
    $("#step-nation").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderNations();
  renderPassport();
  renderIdentity();
  renderToday();
  renderGroupTabs();
  renderGroupTable();
  renderGroupsAll();
  renderResults();
  renderStatTabs();
  renderStats();
  renderSchedule();
  renderR32();
  renderIntel();

  tickCountdown();
  setInterval(tickCountdown, 1000);

  $("#download-wallchart").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Wallchart PDF coming soon — Aryan's still drawing the grid lines.");
  });

  // Scroll-reveal animations (after all renders are in the DOM)
  setupReveals();
}

document.addEventListener("DOMContentLoaded", init);
