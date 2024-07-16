/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,

  parserOptions: {
    project: true,
    tsconfigRootDir: __dirname,
  },

  extends: ['@qtc-repo/eslint-config-custom/react'],
}
