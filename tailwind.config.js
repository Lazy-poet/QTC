import baseConfig from '@qtc-repo/tailwind-config/base'

export default {
  ...baseConfig,
  content: ['./**/*.{ts,tsx,mdx}', './node_modules/flowbite-react/**/*.js'],
}
