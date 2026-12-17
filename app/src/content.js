import cliffImage from "./assets/field-cliff.webp";
import estuaryImage from "./assets/field-estuary.webp";
import woodImage from "./assets/field-wood.webp";

export const pieces = [
  {
    id: "long-walk-home",
    num: "01",
    kind: "essay",
    label: "Essay",
    title: "The long walk home",
    note: "Maya Ellis walks the coast path and finds the villages the map forgot.",
    meta: "6 min"
  },
  {
    id: "ferry-nowhere",
    num: "02",
    kind: "walk",
    label: "Walk",
    title: "A ferry to nowhere",
    note: "The 7:40 from the Sound, and the four passengers who take it every day.",
    meta: "9 min"
  },
  {
    id: "last-lighthouse-keeper",
    num: "03",
    kind: "interview",
    label: "Interview",
    title: "The last lighthouse keeper",
    note: "Forty years of weather, and what automation actually changed.",
    meta: "14 min"
  },
  {
    id: "salt-signal",
    num: "04",
    kind: "essay",
    label: "Essay",
    title: "Salt and signal",
    note: "Fifteen years of fog, and the radio that kept a village talking.",
    meta: "7 min"
  },
  {
    id: "three-bridges",
    num: "05",
    kind: "walk",
    label: "Walk",
    title: "Three bridges, one river",
    note: "An afternoon upstream, where the path runs out and the water does the rest.",
    meta: "5 min"
  },
  {
    id: "mapmakers-daughter",
    num: "06",
    kind: "interview",
    label: "Interview",
    title: "The mapmaker's daughter",
    note: "On inheriting a drawer of hand-drawn coastlines, and finishing them.",
    meta: "11 min"
  }
];

export const archiveCards = [
  {
    id: "cliff-november",
    image: cliffImage,
    alt: "Waves breaking against a dark, weathered cliff under an overcast sky.",
    kicker: "Essay · Issue 9",
    title: "A cliff in November",
    blurb: "On erosion, and the houses that are slowly becoming history."
  },
  {
    id: "wood-moved",
    image: woodImage,
    alt: "An autumn woodland path covered in fallen leaves beneath tall trees.",
    kicker: "Walk · Issue 11",
    title: "The wood that moved",
    blurb: "Six miles of boundary hedge, and a dispute older than the trees."
  },
  {
    id: "sound-notes",
    image: estuaryImage,
    alt: "A quiet harbour at dusk, its calm water reflecting pink and blue clouds.",
    kicker: "Interview · Issue 12",
    title: "Notes from the Sound",
    blurb: "A boatbuilder on wood, weather and doing one thing well."
  }
];
