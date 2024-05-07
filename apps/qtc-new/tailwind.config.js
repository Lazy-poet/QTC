const baseConfig = require("@qtc-repo/tailwind-config/base");
module.exports = {
  ...baseConfig,
  content: [
    "./node_modules/flowbite-react/**/*.js",
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./libs/**/*.{ts,tsx}",
    "./public/**/*.html",
  ],
  plugins: [require("flowbite/plugin"), require("daisyui")],
};
