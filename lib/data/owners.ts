// Who owns common household and personal-care brands.
// Ownership only: being here does NOT put a company on a boycott list. It lets the
// boycott check reach the right company when Open Food Facts has no brand owner and
// Wikidata can't tell which "Dawn" or "Tide" is meant.
// Only brands whose owner is clear in the US market. Brand names that are also common
// words (All, Simple, Native, Secret, Finish...) are left out so they can't misfire.

const OWNERS: Record<string, string[]> = {
  "Procter & Gamble": [
    "dawn", "tide", "gain", "downy", "bounce", "cascade", "swiffer", "mr. clean", "mr clean", "febreze", "bounty",
    "charmin", "puffs", "pampers", "luvs", "always", "tampax", "gillette", "venus", "braun", "oral-b", "oral b",
    "crest", "olay", "head & shoulders", "head and shoulders", "pantene", "herbal essences", "aussie",
    "old spice", "vicks", "metamucil", "pepto-bismol", "pepto bismol", "zzzquil", "nyquil", "dayquil",
    "ariel", "lenor", "fairy", "ambi pur", "prilosec otc",
  ],
  Unilever: [
    "dove", "dove men+care", "axe", "lynx", "degree", "rexona", "vaseline", "hellmann's", "hellmanns", "knorr",
    "sunsilk", "tresemme", "tresemmé", "lifebuoy", "pond's", "ponds", "seventh generation",
    "cif", "domestos",
  ],
  "Colgate-Palmolive": ["colgate", "palmolive", "ajax", "softsoap", "irish spring", "speed stick", "lady speed stick", "tom's of maine", "hill's", "hill's science diet"],
  "Kimberly-Clark": ["huggies", "pull-ups", "kleenex", "cottonelle", "kotex", "u by kotex", "depend", "poise", "goodnites"],
  "The Clorox Company": ["clorox", "glad", "pine-sol", "pine sol", "kingsford", "hidden valley", "burt's bees", "liquid-plumr", "fresh step", "scoop away", "formula 409", "tilex"],
  Reckitt: ["lysol", "dettol", "vanish", "durex", "mucinex", "strepsils", "nurofen", "veet"],
  "Church & Dwight": ["arm & hammer", "arm and hammer", "oxiclean", "trojan", "batiste", "therabreath", "waterpik", "hero cosmetics", "mighty patch", "nair", "first response", "vitafusion", "orajel", "kaboom"],
  Kenvue: ["neutrogena", "aveeno", "listerine", "band-aid", "band aid", "tylenol", "johnson's", "johnsons", "zyrtec", "benadryl", "motrin", "visine", "rogaine", "clean & clear", "le petit marseillais"],
  "L'Oréal": ["l'oréal", "l'oreal", "l'oreal paris", "garnier", "maybelline", "maybelline new york", "lancôme", "lancome", "cerave", "la roche-posay", "la roche posay", "kiehl's", "nyx", "nyx professional makeup", "vichy", "essie", "redken", "kérastase", "kerastase", "urban decay", "it cosmetics", "youth to the people"],
  Henkel: ["purex", "dial", "snuggle", "schwarzkopf", "got2b", "loctite", "renuzit", "zout", "persil proclean"],
  "Estée Lauder Companies": ["estée lauder", "estee lauder", "clinique", "m·a·c", "bobbi brown", "la mer", "aveda", "too faced", "tom ford beauty", "the ordinary"],
};

const BY_BRAND = new Map<string, string>();
for (const [owner, brands] of Object.entries(OWNERS)) for (const b of brands) BY_BRAND.set(b, owner);

/** The owner of a well-known brand, or undefined. Brand names are matched exactly (case and spaces ignored). */
export function knownOwner(brand: string): string | undefined {
  const key = brand.toLowerCase().replace(/\s+/g, " ").trim();
  return BY_BRAND.get(key) ?? BY_BRAND.get(key.replace(/[®™]/g, "").trim());
}
