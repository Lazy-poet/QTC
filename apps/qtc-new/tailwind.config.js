/** @type {import('tailwindcss').Config} */
import baseConfig from '@qtc-repo/tailwind-config/base'
export default {
  presets: [baseConfig],
  content: [
    './components/**/*.{ts,tsx,mdx}',
    './app/**/*.{ts,tsx,mdx}',
    './libs/**/*.{ts,tsx}',
    './public/**/*.html',
    '../../packages/ui/components/**/*.{ts,tsx}',
    '../../packages/common/**/*.{ts,tsx}',
    '../../node_modules/flowbite-react/**/*.js',
  ],
}
