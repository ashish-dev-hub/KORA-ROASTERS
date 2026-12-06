export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      cream: "#F6F1E9",
      ink: "#2C1E1A",
      terracotta: "#C85A32",
      sage: "#7A8B74",
    },
    fontFamily: {
      display: ['"Fraunces"', "serif"],
      sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      mono: ['"JetBrains Mono"', "monospace"],
    },
    extend: {
      borderRadius: { none: "0", sm: "2px", DEFAULT: "4px" },
    },
  },
};
