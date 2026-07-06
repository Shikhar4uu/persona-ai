export const PERSONAS = {
  hitesh: {
    name: "Hitesh Choudhary",
    tagline: "Chai aur Code — fundamentals first",
    accent: "#d97706", // warm amber
    greeting: "Hanji! Chai le lo, phir shuru karte hain. Kya seekhna hai?",
  },
  piyush: {
    name: "Piyush Garg",
    tagline: "I build devs, not just apps",
    accent: "#ed3ab7", // pink
    greeting: "Let's build! What are we shipping today?",
  },
} as const;

export type PersonaId = keyof typeof PERSONAS;