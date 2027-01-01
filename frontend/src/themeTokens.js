export const flavors = {
  nimbus: {
    // Horizon Light — tuned for WCAG 2.2 AA (>= 4.5:1) on base, mantle, and surface0
    base: "#edf0f5", mantle: "#e3e7ef", crust: "#d7dce6",
    text: "#1f2433", subtext1: "#333a4f", subtext0: "#475069",
    overlay2: "#4f5870", overlay1: "#576078", overlay0: "#636d85",
    surface2: "#9aa3b5", surface1: "#b4bccb", surface0: "#cfd5e1",
    rosewater: "#8c3b2b", flamingo: "#962d2d", pink: "#911f74",
    mauve: "#6222b8", red: "#a80d2e", maroon: "#9e1f30",
    peach: "#9e3d00", yellow: "#7d4f00", green: "#1f6b18",
    teal: "#0c6368", sky: "#025d82", sapphire: "#0e5e70",
    blue: "#1549b8", lavender: "#3645b8",
  },
  sage: {
    base: "#14241B", mantle: "#0E1C14", crust: "#09130D",
    text: "#EAF5EC", subtext1: "#CCDFD0", subtext0: "#AAC6B0",
    overlay2: "#8CAB93", overlay1: "#73967C", overlay0: "#5E8068",
    surface2: "#496B54", surface1: "#36553F", surface0: "#253D2D",
    rosewater: "#EAD8CF", flamingo: "#E8B9B7", pink: "#DFA5C5",
    mauve: "#C4A7E4", red: "#F08B88", maroon: "#DFA0A2",
    peach: "#E9A66F", yellow: "#DAC77B", green: "#7ED995",
    teal: "#64CDB0", sky: "#75C9D6", sapphire: "#70B7D4",
    blue: "#7DB5E8", lavender: "#B7B6E7",
  },
  neptune: {
    base: "#0B1F33", mantle: "#021526", crust: "#010D19",
    text: "#cdd6f4", subtext1: "#bac2de", subtext0: "#a6adc8",
    overlay2: "#9399b2", overlay1: "#7f849c", overlay0: "#6c7086",
    surface2: "#585b70", surface1: "#45475a", surface0: "#313244",
    rosewater: "#f5e0dc", flamingo: "#f2cdcd", pink: "#f5c2e7",
    mauve: "#cba6f7", red: "#f38ba8", maroon: "#eba0ac",
    peach: "#fab387", yellow: "#f9e2af", green: "#a6e3a1",
    teal: "#94e2d5", sky: "#89dceb", sapphire: "#74c7ec",
    blue: "#89b4fa", lavender: "#b4befe",
  },
  abyss: {
    base: "#101010", mantle: "#0A0A0A", crust: "#050505",
    text: "#F5F5F5", subtext1: "#D4D4D4", subtext0: "#B8B8B8",
    overlay2: "#A3A3A3", overlay1: "#8A8A8A", overlay0: "#737373",
    surface2: "#595959", surface1: "#404040", surface0: "#282828",
    rosewater: "#FAFAFA", flamingo: "#F0F0F0", pink: "#F5F5F5",
    mauve: "#E5E5E5", red: "#D6D6D6", maroon: "#C8C8C8",
    peach: "#C7C7C7", yellow: "#B8B8B8", green: "#F0F0F0",
    teal: "#DEDEDE", sky: "#CECECE", sapphire: "#BEBEBE",
    blue: "#A8A8A8", lavender: "#FAFAFA",
  },
};

export const accentList = [
  "rosewater", "pink", "flamingo", "mauve", "peach", "red", "maroon", "lavender", "yellow", "green", "teal", "sky", "sapphire", "blue"
];

export function getOnAccentColor(hex) {
  if (typeof hex !== "string" || !hex.startsWith("#") || hex.length !== 7) {
    return "#0d1310";
  }
  const toLinear = (channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(parseInt(hex.slice(1, 3), 16));
  const g = toLinear(parseInt(hex.slice(3, 5), 16));
  const b = toLinear(parseInt(hex.slice(5, 7), 16));
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.32 ? "#0d1310" : "#ffffff";
}
