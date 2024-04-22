const baseConfig = require("@repo/config/tailwind/base");

module.exports = {
  ...baseConfig,
  content: ["./components/**/*.{ts,tsx}", "./public/**/*.html"],
  plugins: [require("flowbite/plugin"), require("daisyui")],
};
