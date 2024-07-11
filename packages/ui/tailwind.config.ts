import baseConfig from '@qtc-repo/tailwind-config/base';

const config = {
  presets: [baseConfig],
  content: ['./components/**/*.{ts,tsx}'],
  plugins: [require('tailwindcss-animate')],
};

export default config;
