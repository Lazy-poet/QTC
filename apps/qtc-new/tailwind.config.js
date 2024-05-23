/** @type {import('tailwindcss').Config} */
const baseConfig = require('@qtc-repo/tailwind-config/base')
module.exports = {
  presets: [baseConfig],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx,mdx}',
    './libs/**/*.{ts,tsx}',
    './public/**/*.html',
    '../../packages/ui/components/**/*.{ts,tsx}',
    '../../packages/common/**/*.{ts,tsx}',
    '../../node_modules/flowbite-react/**/*.js',
  ],
  plugins: [require('flowbite/plugin'), require('daisyui'), require('tailwindcss-animate')],
}
