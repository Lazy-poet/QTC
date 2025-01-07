import { join, dirname, resolve } from "path";
import type { StorybookConfig } from "@storybook/nextjs";
import TsconfigPathsPlugin from "tsconfig-paths-webpack-plugin";

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, "package.json")));
}

/** @type { import('@storybook/nextjs').StorybookConfig } */
const config: StorybookConfig = {
  stories: [
    "../packages/ui/**/*.mdx",
    "../packages/ui/**/*.stories.@(js|jsx|mjs|ts|tsx|mdx)",
    "../apps/qtc-new/components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    getAbsolutePath("@storybook/addon-onboarding"),
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-essentials"),
    getAbsolutePath("@chromatic-com/storybook"),
    getAbsolutePath("@storybook/addon-interactions"),
    getAbsolutePath("storybook-addon-react-docgen"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("@storybook/addons"),
  ],
  framework: "@storybook/nextjs",
  docs: {
    autodocs: "tag",
  },
  webpackFinal: async (config) => {
    if (config.resolve) {
      config.resolve.plugins = [
        ...(config.resolve.plugins || []),
        //repeat with correct path for all the available apps
        new TsconfigPathsPlugin({
          extensions: config.resolve.extensions,
          configFile: resolve(__dirname, "../apps/qtc-new", "tsconfig.json"),
        }),
      ];
    }
    config.module?.rules?.push({
      test: /\.css$/,
      use: [
        {
          loader: "postcss-loader",
          options: {
            postcssOptions: {
              plugins: [require("tailwindcss"), require("autoprefixer")],
            },
          },
        },
      ],
      include: resolve(__dirname, "../"),
    });
    return config;
  },
};
export default config;
