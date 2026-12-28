/**
 * Single source of truth for the ANITHIUM visual identity.
 * Theme: Mineral Teal — warm porcelain, deep mineral teal and a controlled lime signal.
 */
export const brandConfig = {
  themeName: "Mineral Teal",
  colors: {
    background: "#F3F1EA",
    surface: "#FFFEFA",
    surfaceMuted: "#E7EEE8",
    foreground: "#172B2A",
    foregroundMuted: "#566A64",
    brand: "#176B63",
    brandStrong: "#10564F",
    brandSoft: "#DCEAE3",
    accent: "#D6F36A",
    accentStrong: "#C4E64E",
    dark: "#102321",
    darkSurface: "#19332F",
    darkBorder: "#34504A",
    border: "#D5DED7"
  },
  usage: {
    background: "Warm porcelain is the default canvas for reading and exploration.",
    brand: "Mineral teal identifies primary actions, links and key brand moments.",
    accent: "Signal lime is a small, high-energy highlight for CTAs, markers and motion details.",
    dark: "Deep teal is reserved for immersive feature bands, footer and product showcases."
  }
} as const;
