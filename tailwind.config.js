const baseConfig = require("@qtc-repo/tailwind-config/base");

module.exports = {
  ...baseConfig,
  content: ["./**/*.{ts,tsx}", "./node_modules/flowbite-react/**/*.js"],
  plugins: [require("flowbite/plugin"), require("daisyui")],
};
