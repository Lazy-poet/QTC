const { resolve } = require("node:path");

const project = resolve(process.cwd(), "tsconfig.json");
const package = resolve("../../packages/configs/tsconfig", "base.json");

/*
 * This is a custom ESLint configuration for use with
 * Next.js apps.
 *
 * This config extends the Vercel Engineering Style Guide.
 * For more information, see https://github.com/vercel/style-guide
 *
 */

module.exports = {
  extends: [
    "@vercel/style-guide/eslint/node",
    "@vercel/style-guide/eslint/typescript",
    "@vercel/style-guide/eslint/browser",
    "@vercel/style-guide/eslint/react",
    "@vercel/style-guide/eslint/next",
    "eslint-config-turbo",
  ]
    .map(require.resolve)
    .concat(["plugin:@next/next/recommended"]),
  parserOptions: {
    project,
  },
  globals: {
    React: true,
    JSX: true,
  },
  settings: {
    "import/parsers": {
      "@typescript-eslint/parser": [".ts", ".tsx"],
    },
    "import/resolver": {
      typescript: {
        project: [project, package],
      },
      node: {
        extensions: [".mjs", ".js", ".jsx", ".ts", ".tsx"],
      },
    },
  },
  ignorePatterns: ["node_modules/", "dist/"],
  // add rules configurations here
  rules: {
    "import/no-default-export": "off",
    "import/no-unresolved": "off",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/consistent-type-definitions": "off",
    "react/jsx-sort-props": "off",
    "unicorn/filename-case": "off",
    "@typescript-eslint/dot-notation": "off",
    "@typescript-eslint/no-empty-function": "off",
    "tailwindcss/no-custom-classname": "off",
    "testing-library/prefer-screen-queries": "off",
    "@next/next/no-html-link-for-pages": "off",
    "@typescript-eslint/no-confusing-void-expression": "off",
    "jsx-a11y/click-events-have-key-events": "off",
    "jsx-a11y/no-static-element-interactions": "off",
    "react/jsx-curly-brace-presence": "off",
    "jsx-a11y/anchor-is-valid": "off",
    camelcase: "off",
    "@typescript-eslint/no-unnecessary-condition": "off",
    "@typescript-eslint/no-explicit-any": "off",
    "react/function-component-definition": "off",
    "@typescript-eslint/no-unsafe-argument": "off",
    "@typescript-eslint/no-non-null-assertion": "off",
    "react/no-array-index-key": "off",
    "@typescript-eslint/prefer-reduce-type-parameter": "off",
    "@typescript-eslint/no-unnecessary-type-assertion": "off",
    "jsx-a11y/no-noninteractive-element-interactions": "off",
    "eslint-comments/require-description": "off",
    "@typescript-eslint/no-unsafe-member-access": "off",
    "@typescript-eslint/no-unsafe-call": "off",
    "no-implicit-coercion": "off",
    "react/self-closing-comp": "off",
    "@typescript-eslint/no-unsafe-assignment": "off",
    "react/no-array-index-key": "off",
    "import/order": "off",
    "@typescript-eslint/consistent-type-import": "off",
    "no-nested-ternary": "off",
    "@typescript-eslint/no-floating-promises": "off",
    "@typescript-eslint/prefer-ts-expect-error": "off",
    "no-lonely-if": "off",
    "import/no-named-as-default-member": "off",
    "@typescript-eslint/consistent-type-imports": "off",
    "@typescript-eslint/array-type": "off",
    "@typescript-eslint/ban-ts-comment": "off",
    "jsx-a11y/interactive-supports-focus": "off",
    "@typescript-eslint/no-misused-promises": "off",
    "prefer-template": "off",
    "@typescript-eslint/no-useless-template-literals": "off",
    "@typescript-eslint/no-misused-promises": "off",
    "react/button-has-type": "off",
    "jsx-a11y/label-has-associated-control": "off",
    "react/no-unstable-nested-components": "off",
    "no-param-reassign": "off",
    "@typescript-eslint/no-var-requires": "off",
    "@typescript-eslint/no-dynamic-delete": "off",
    "prefer-const": "off",
    "@typescript-eslint/naming-convention": "off",
    "@typescript-eslint/no-shadow": "off",
    "@typescript-eslint/no-unused-vars": "off",
    "import/newline-after-import": "off",
    "no-useless-return": "off",
    "import/newline-after-import": "off",
    "@typescript-eslint/prefer-optional-chain": "off",
    "react/jsx-no-useless-fragment": "off",
    "@typescript-eslint/non-nullable-type-assertion-style": "off",
    "no-unused-vars": "off",
    "@typescript-eslint/no-unsafe-enum-comparison": "off",
    "no-console": "off",
    "turbo/no-undeclared-env-vars": "off",
    "no-empty": "off",
    "@typescript-eslint/ban-types": "off",
    "react/jsx-no-leaked-render": "off",
    "no-case-declarations": "off",
    "@typescript-eslint/no-unsafe-return": "off",
    "no-await-in-loop": "off",
    "prefer-named-capture-group": "off",
    "@typescript-eslint/consistent-indexed-object-style": "off",
    "import/no-extraneous-dependencies": "off",
    "react/no-unknown-property": [
      2,
      {
        "ignore": [
          "jsx",
          "global",
        ]
      }
    ]
  },
};
