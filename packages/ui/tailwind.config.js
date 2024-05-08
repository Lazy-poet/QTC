const baseConfig = require("@qtc-repo/tailwind-config/base");

module.exports = {
  ...baseConfig,
  content: ["./components/**/*.{ts,tsx,mdx}", "./public/**/*.html"],
  plugins: [require("flowbite/plugin"), require("daisyui")],
};
