const baseConfig = require("@qtc-repo/tailwind-config/base");

module.exports = {
  ...baseConfig,
  content: [
    "./node_modules/flowbite-react/**/*.js",
    "./src/pages/*.{ts,tsx}",
    "./public/**/*.html",
  ],
  plugins: [require("flowbite/plugin")],
};
