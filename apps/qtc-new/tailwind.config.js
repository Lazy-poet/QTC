const baseConfig = require("@qtc-repo/tailwind-config/base");

module.exports = {
  presets: [baseConfig],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./libs/**/*.{ts,tsx}",
    "./public/**/*.html",
    "../../packages/ui/components/**/*.{ts,tsx}",
    "../../packages/common/**/*.{ts,tsx}",
  ],
};
