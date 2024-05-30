import type {Config} from "tailwindcss";
import baseConfig from '@qtc-repo/tailwind-config/base'

const config = {
    presets: [baseConfig as Partial<Config>],
    content: [
        "./components/**/*.{ts,tsx}",
    ],
    plugins: [require('tailwindcss-animate')],
} satisfies Config;

export default config;