// A small, FAKE dataset just to get the game mechanic working.
// We'll replace this with real researched player stats later.
// Each entry is ONE player, for ONE team, in ONE era --
// e.g. "Sehwag" only exists here as India's 2007 opener, not
// as a general all-time entry.

const players = [
  // --- India, 2007 era ---
  { id: 1, name: "Gambhir", team: "India", era: "2007", role: "opener" },
  { id: 2, name: "Sehwag", team: "India", era: "2007", role: "opener" },
  { id: 3, name: "Yuvraj", team: "India", era: "2007", role: "top_middle" },
  { id: 4, name: "Dhoni", team: "India", era: "2007", role: "keeper" },
  { id: 5, name: "Harbhajan", team: "India", era: "2007", role: "spinner" },

  // --- West Indies, 2016 era ---
  { id: 6, name: "Gayle", team: "West Indies", era: "2016", role: "opener" },
  { id: 7, name: "Charles", team: "West Indies", era: "2016", role: "opener" },
  { id: 8, name: "Russell", team: "West Indies", era: "2016", role: "allrounder" },
  { id: 9, name: "Ramdin", team: "West Indies", era: "2016", role: "keeper" },
  { id: 10, name: "Badree", team: "West Indies", era: "2016", role: "spinner" },

  // --- Australia, 2021 era ---
  { id: 11, name: "Warner", team: "Australia", era: "2021", role: "opener" },
  { id: 12, name: "Maxwell", team: "Australia", era: "2021", role: "top_middle" },
  { id: 13, name: "Stoinis", team: "Australia", era: "2021", role: "allrounder" },
  { id: 14, name: "Carey", team: "Australia", era: "2021", role: "keeper" },
  { id: 15, name: "Starc", team: "Australia", era: "2021", role: "pacer" },
  { id: 16, name: "Hazlewood", team: "Australia", era: "2021", role: "pacer" },
  { id: 17, name: "Zampa", team: "Australia", era: "2021", role: "spinner" },
];

// "export default" makes this list available to OTHER files --
// specifically, App.jsx will "import" it in the next step.
export default players;