const execSync = require("child_process").execSync;

const lastCommitCommand = "git rev-parse HEAD";
/** @type {import('next').NextConfig} */
const {
  BugsnagSourceMapUploaderPlugin,
  BugsnagBuildReporterPlugin,
} = require("webpack-bugsnag-plugins");

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  // assetPrefix: process.env.NODE_ENV === "development" ? "https://work-from-home-2.vercel.app" : 'https://ppi.claimingmadeeasy.com',
  publicRuntimeConfig: {
    site: {
      name: "QUICK TAX CLAIMS LIMITED",
      url:
        process.env.NODE_ENV === "development"
          ? "https://work-from-home-2.vercel.app"
          : "qtc-brand-switch.vercel.app/",
      title: "QUICK TAX CLAIMS LIMITED™ - Refund Tax Claim Platform",
      description:
        "QUICK TAX CLAIMS LIMITED™ is a trading style of Ortex Marketing Ltd",
      socialPreview: "/images/logo.png",
      domain: "qtc-brand-switch.vercel.app/",
    },
  },
  images: {
    domains: [
      "work-from-home-2.vercel.app",
      "claimingmadeeasy.com",
      "qtc-brand-switch.vercel.app/",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flowbite.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: ["pdfjs-dist"],
  productionBrowserSourceMaps: true,
  webpack(config, { buildId, isServer, webpack, dev }) {
    config.plugins.push(
      new webpack.DefinePlugin({
        // Define the build id so that it can be accessed in the client when reporting errors
        "process.env.NEXT_BUILD_ID": JSON.stringify(buildId),
        "process.env.NEXT_IS_SERVER": JSON.stringify(isServer),
      })
    );

    // Upload source maps on production build
    if (!dev) {
      config.devtool = isServer ? false : "source-map";
      // console.log("Updating bugsnag sourcemaps");
      // config.plugins.push(
      //   new BugsnagBuildReporterPlugin(
      //     {
      //       apiKey: "857999de070c4fcaac40c4167de2aa54",
      //       appVersion: buildId,
      //       releaseStage: process.env.NODE_ENV,
      //     },
      //     { logLevel: "debug" }
      //   ),
      //   new BugsnagSourceMapUploaderPlugin({
      //     apiKey: "857999de070c4fcaac40c4167de2aa54",
      //     appVersion: buildId,
      //     overwrite: true,
      //     publicPath: !dev
      //       ? "https://qtc-brand-switch.vercel.app//_next/"
      //       : "http://localhost:3000/_next/",
      //   })
      // );
      if (!isServer) {
        // Enable optimization only for production client bundles
        config.optimization.splitChunks = {
          chunks: "all",
          name: "common",
        };
      }
    }
    return config;
  },

  async generateBuildId() {
    return execSync(lastCommitCommand).toString().trim();
  },
};

module.exports = nextConfig;
